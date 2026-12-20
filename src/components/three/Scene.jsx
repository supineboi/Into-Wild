import { useFrame, useLoader, useThree } from "@react-three/fiber";
import { useEffect, useRef } from "react";
import { TextureLoader } from "three";
import AnimalUrls from '../../data/animals/urls.json'
import MeshCard from "./MeshCard";
import useIsMobile from "../../hooks/useIsMobile";

const LERP_FACTOR = 0.05;

const Scene = ({activeKey, changeKeyHandler}) => {
    const groupRef = useRef(null);
    const currentRotationRef = useRef(0);
    const targetRotationRef = useRef(0);

    const scrollSpeedRef = useRef(0);
    const targetScrollSpeedRef = useRef(0);

    const targetMouseMoveRef = useRef({x:0, y:0});
    const {gl} = useThree();


    const isMobile = useIsMobile();

    useEffect(() => {
        currentRotationRef.current = 0;
        targetRotationRef.current = 0;
        scrollSpeedRef.current = 0;
        targetScrollSpeedRef.current = 0;
        if (groupRef.current) groupRef.current.rotation.set(0, 0, 0);
    }, [isMobile]);

    useEffect( () => {
        if (isMobile) return;
        const handleScroll = (e) => {
            e.preventDefault();

            // Limit the impact of a single scroll event
            const scrollDelta = Math.max(-100, Math.min(e.deltaY, 100));

            targetRotationRef.current += scrollDelta * 0.003;

            targetScrollSpeedRef.current = Math.max(
                -0.15,
                Math.min(targetScrollSpeedRef.current + scrollDelta * 0.003, 0.15)
            );
        };

        const canvas = gl.domElement;
        canvas.addEventListener('wheel', handleScroll, {passive: false});
        
        return () => {
            canvas.removeEventListener('wheel', handleScroll)
        }
    }, [gl, isMobile])

    useEffect(() => {
        if (!isMobile) return;

        const canvas = gl.domElement;
        let startX = 0;
        let startY = 0;
        let lastX = 0;
        let axis = null; // 'x' | 'y' | null

        const onTouchStart = (e) => {
            const t = e.touches[0];
            startX = lastX = t.clientX;
            startY = t.clientY;
            axis = null;
        };

        const onTouchMove = (e) => {
            const t = e.touches[0];

            // Decide the gesture direction once, after a few pixels of movement
            if (axis === null) {
                const dx = Math.abs(t.clientX - startX);
                const dy = Math.abs(t.clientY - startY);
                if (dx < 6 && dy < 6) return;
                axis = dx > dy ? 'x' : 'y';
            }

            // Vertical gesture: leave it to the page scroll
            if (axis === 'y') return;

            const delta = t.clientX - lastX;
            lastX = t.clientX;

            targetRotationRef.current += delta * 0.01;
            targetScrollSpeedRef.current = Math.max(
                -0.15,
                Math.min(targetScrollSpeedRef.current + delta * 0.003, 0.15)
            );
        };

        const onTouchEnd = () => { axis = null; };

        canvas.addEventListener('touchstart', onTouchStart, { passive: true });
        canvas.addEventListener('touchmove', onTouchMove, { passive: true });
        canvas.addEventListener('touchend', onTouchEnd);
        canvas.addEventListener('touchcancel', onTouchEnd);

        return () => {
            canvas.removeEventListener('touchstart', onTouchStart);
            canvas.removeEventListener('touchmove', onTouchMove);
            canvas.removeEventListener('touchend', onTouchEnd);
            canvas.removeEventListener('touchcancel', onTouchEnd);
        };
    }, [gl, isMobile]);
    
    useEffect( () => {
        const handleMouseMove = (e) => {
            targetMouseMoveRef.current.x = (e.clientX/ window.innerWidth - 0.5) * 2;
            targetMouseMoveRef.current.y = (e.clientY/ window.innerHeight - 0.5) * 2;
        }
        window.addEventListener('mousemove', handleMouseMove)

        return () => window.removeEventListener('mousemove', handleMouseMove)
    }, [])

    useFrame((state, delta) => {
        if (!groupRef.current) return;

        currentRotationRef.current += (targetRotationRef.current - currentRotationRef.current) * LERP_FACTOR;
        scrollSpeedRef.current += (targetScrollSpeedRef.current - scrollSpeedRef.current) * LERP_FACTOR;
        
        if (isMobile) {
            groupRef.current.rotation.y = currentRotationRef.current;
        } else {
            groupRef.current.rotation.x = currentRotationRef.current;
        }
        
        // groupRef.current.rotation.x += (-targetMouseMoveRef.current.x * 0.3 - groupRef.current.rotation.x) * 0.5;
        // groupRef.current.rotation.z += (targetMouseMoveRef.current.y * 0.3 - groupRef.current.rotation.z) * 0.5;

        targetScrollSpeedRef.current *= 0.8;
    })

    const textures = useLoader(
        TextureLoader, 
        AnimalUrls.map( animal => animal.url)
    );

    const onClickHandler = (key) => {
        changeKeyHandler(key);
    }

    return (
        <>
            <group ref={groupRef}>
                {
                    AnimalUrls.map( (animal, idx) => <MeshCard
                        key={animal.name} 
                        index={idx} 
                        texture={textures[idx]}
                        scrollSpeedRef={scrollSpeedRef}
                        totalTextures = {textures.length}
                        isMobile={isMobile}
                        clickHandler = {() => onClickHandler(animal.name)}
                        isActive={animal.name === activeKey}
                    />)
                }
            </group>
        </>
    )
}

export default Scene;

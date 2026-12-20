import { Color, DoubleSide, LinearFilter, SRGBColorSpace } from "three";
import vertexShader from '../../shaders/vertex.glsl'
import fragmentShader from '../../shaders/fragment.glsl'
import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { useThree } from "@react-three/fiber";
import { Vector3 } from "three";

const CARD_H = 1.2;
const CARD_W = 1.8;
const RADIUS = 2.7;
const TINT = new Color("#1a1a1a");
const ACTIVE_MIX = 0.55;

const MeshCard = ({index, texture, totalTextures, scrollSpeedRef, clickHandler, isMobile, isActive}) => {
    console.log("Mesh card is rendered !")
    const angle = (index/totalTextures) * 2 * Math.PI;
    const xy =   RADIUS * Math.sin(angle);
    const z = RADIUS * Math.cos(angle);
    const materialRef = useRef(null);

    // texture.colorSpace = SRGBColorSpace;
    texture.minFilter = LinearFilter;
    texture.magFilter = LinearFilter;

    const uniforms = useMemo(() => ({
        uTexture: { value: texture },
        uScrollSpeed: { value: 0 },
        uTint: { value: TINT },
        uMix: { value: 0 },
    }), [texture]);

    useFrame(() => {
        const u = materialRef.current?.uniforms;
        if (!u) return;
        u.uScrollSpeed.value = scrollSpeedRef.current;

        const target = isActive ? ACTIVE_MIX : 0;
        u.uMix.value += (target - u.uMix.value) * 0.1;
    });

    const meshRef = useRef(null);
    const { camera } = useThree();

    const isCardClickable = () => {
        const mesh = meshRef.current;

        const normal = new Vector3();
        const cardPosition = new Vector3();
        const toCamera = new Vector3();

        mesh.getWorldDirection(normal);
        mesh.getWorldPosition(cardPosition);

        toCamera.subVectors(camera.position, cardPosition).normalize();

        const dot = normal.dot(toCamera);   
        console.log("Dota value :: ", dot)

        if (dot > 0.65) {
            return true;
        }
        return false
    }

    const handleClick = () => {
        if(isCardClickable()){
            clickHandler();
        }
    };
    
    const handlePointerMove = (e) => {
        e.stopPropagation();
        document.body.style.cursor = isCardClickable()
            ? "pointer"
            : "default";
    };

    const handlePointerOut = (e) => {
        e.stopPropagation();    
        document.body.style.cursor = "default";
    };

    console.log("Window ration :: ", window.innerHeight, window.innerWidth)
    const position = [
        ...isMobile ? [
            xy,
            0
        ] : [
            0,
            xy
        ],
        z
    ]
    const rotation = [
        ...isMobile? [
            0,
            angle
        ] : [
            -angle,
            0
        ],
        0
    ]
    console.log(rotation, position)

    return <>
        {/* <OrbitControls /> */}
        <mesh 
            ref={meshRef} 
            onClick={handleClick} 
            position={position} 
            rotation={rotation}
            onPointerMove={handlePointerMove}
            onPointerOut={handlePointerOut}
        >
            <planeGeometry args={[CARD_W, CARD_H, 32, 32]}/>
            <shaderMaterial
                ref={materialRef}
                vertexShader={vertexShader}
                fragmentShader={fragmentShader}
                side={DoubleSide}
                transparent
                uniforms={uniforms}
            />
        </mesh>
    </>
}

export default MeshCard;
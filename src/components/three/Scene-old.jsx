
import { useFrame, useLoader } from '@react-three/fiber'
import { OrbitControls, useGLTF } from '@react-three/drei'
import { SRGBColorSpace, TextureLoader } from 'three'
import GoldenTexture from '../../assets/golden.jpg'
import MetroModel from '../assets/metro.glb?url'
import { Suspense, useRef } from 'react'

function Scene() {
    const meshRef = useRef(null);

    useFrame((state, delta) => {
        // meshRef.current.rotation.y += delta;
    })

    const metroModel = useGLTF(MetroModel);
    console.log(metroModel)

    const texture = useLoader(TextureLoader, GoldenTexture)
    texture.colorSpace = SRGBColorSpace

    
    return (
        <>
        <ambientLight intensity={2} />

        <mesh ref={meshRef}>
            <boxGeometry args={[3, 3, 3]} />
            <meshStandardMaterial map={texture} />
        </mesh>
        <Suspense>
            <primitive object={metroModel.scene}/>
        </Suspense>
        <OrbitControls />
        </>
    )
}

export default Scene;

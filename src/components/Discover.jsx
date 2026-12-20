import { Center, OrbitControls, useGLTF } from "@react-three/drei"
import { Canvas } from "@react-three/fiber";
import { useControls } from "leva";
import AnimalUrls from '../data/animals/urls.json'
import { NavLink, useNavigate, useParams } from "react-router";
import { useEffect, useState } from "react";
import useIsMobile from "../hooks/useIsMobile";

export default function Discover() {
    let {animalName} = useParams();
    const navigate = useNavigate();
    const [modelScale, setModelScale] = useState(1.3);
    const isMobile = useIsMobile("768");

    useEffect(() => {
        if (!animalName) {
            navigate('/discover/horse', { replace: true });
        }
    }, [animalName, navigate]);

    
    useEffect( () => {
        if(isMobile){
            setModelScale(1);
        } else {
            setModelScale(1.3);
        }
    }, [isMobile])
    
    if (!animalName) return null;
    
    const animalNames = AnimalUrls.map( animal => animal.name);
    const model = useGLTF(`/animals/models/${animalName.toLowerCase()}.glb`);
    // const {x, y, z} = useControls({
    //     x:{ value: 0, min: -5, max: 5, step: 0.1 },
    //     y:{ value: 0, min: -5, max: 5, step: 0.1 },
    //     z:{ value: 0, min: -5, max: 5, step: 0.1 },
    // })

  
    return (
        <div className="h-screen w-screen mt-[10%] bg-wild-black">
            <div className="h-125 md:h-150">
                <Canvas>
                    <OrbitControls
                        enableZoom={false}
                        enablePan={false}
                        enableRotate={true}
                        rotateSpeed={0.5}
                    />
                    <ambientLight intensity={2} />
                    <Center>
                        <primitive scale={modelScale} rotation={[-1, 0, -1]} object={model.scene} />
                    </Center>
                </Canvas>
            </div>
            <div className="flex flex-wrap flex-row justify-center gap-4">
                {animalNames.map((animal) => (
                    <NavLink
                        key={animal}
                        to={`/discover/${animal.toLowerCase()}`}
                        className={({ isActive }) =>
                            `px-5 py-2 rounded-full border text-sm uppercase tracking-wider transition-all duration-300
                            ${
                                isActive
                                    ? "bg-wild-orange text-wild-black border-wild-orange"
                                    : "border-wild-sand/40 text-wild-ivory hover:border-wild-orange hover:text-wild-orange"
                            }`
                        }
                    >
                        {animal}
                    </NavLink>
                ))}
            </div>
        </div>
    )
}

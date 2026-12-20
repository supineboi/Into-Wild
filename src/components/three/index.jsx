import { Canvas} from '@react-three/fiber'
import Scene from './Scene'

const Three = ({selectedKey, changeKeyHandler}) => {
  return (
    <div className='w-full h-[480px] lg:h-screen lg:absolute lg:w-125 lg:top-8 lg:right-0 z-30'>
        <Canvas>
            <Scene 
              activeKey={selectedKey} 
              changeKeyHandler={changeKeyHandler}
            />
        </Canvas>
    </div>
  )
}

export default Three;
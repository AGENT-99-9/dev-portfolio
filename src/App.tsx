import { Canvas } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'

function Box() {
  return (
    <mesh>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial color="orange" />
    </mesh>
  )
}

function App() {
  return (
    <div className="h-screen w-screen bg-gray-900">
      <Canvas camera={{ position: [3, 3, 3] }}>
        {/* Lighting */}
        <ambientLight intensity={0.5} />
        <directionalLight position={[5, 5, 5]} />

        {/* 3D Objects */}
        <Box />

        {/* Camera Controls */}
        <OrbitControls />
      </Canvas>
    </div>
  )
}

export default App

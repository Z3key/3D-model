import React from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';

function Box() {
    return (
        <mesh rotation={[0.4, 0.2, 0]}>
            <boxGeometry args={[3, 3, 3]} />
            {/* <meshStandardMaterial color='yellow'/> */}
            {/* <meshPhongMaterial color='yellow'/> */}
            <meshPhongMaterial color='yellow'/>
        </mesh>
    )
}

export default function ThreeScene() {
    return (
        <Canvas style={{height: 400}}>
            <ambientLight intensity={0.2} />
            <pointLight position={[10, 10, 10]} />
            <directionalLight position={[0, 0, 5]} color="red"/>
            <Box />
            <OrbitControls />
        </Canvas>
    )
}
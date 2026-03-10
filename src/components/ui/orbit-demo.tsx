"use client"

import { Canvas } from "@react-three/fiber"
import { OrbitControls } from "@react-three/drei"
import { ParticleSphere } from "@/components/ui/3d-orbit-gallery"

export function FeatureSection3D() {
    return (
        <div className="w-full h-screen bg-black relative">
            <Canvas camera={{ position: [0, 0, 16], fov: 45 }}>
                <ambientLight intensity={0.5} />
                <pointLight position={[10, 10, 10]} intensity={1} />
                <ParticleSphere />
                <OrbitControls
                    enablePan={true}
                    enableZoom={false}
                    enableRotate={true}
                />
            </Canvas>
            <div className="absolute top-0 left-0 w-full h-64 bg-gradient-to-b from-background to-transparent pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-full h-64 bg-gradient-to-t from-background to-transparent pointer-events-none" />
        </div>
    )
}

"use client"

import * as React from "react"
import { Canvas, useFrame, useThree } from "@react-three/fiber"
import { useGLTF, useProgress, Html, OrbitControls } from "@react-three/drei"
import * as THREE from "three"

function Loader() {
    const { progress } = useProgress()
    return (
        <Html center>
            <div className="flex flex-col items-center gap-3 min-w-[200px] text-center">
                <div className="w-full h-0.5 bg-white/10 rounded-full overflow-hidden">
                    <div
                        className="h-full bg-white/60 rounded-full transition-all duration-300"
                        style={{ width: `${progress}%` }}
                    />
                </div>
                <p className="text-[10px] uppercase tracking-[0.3em] text-white/40">
                    {Math.round(progress)}%
                </p>
            </div>
        </Html>
    )
}

function AutoFit({ children }: { children: React.ReactNode }) {
    const { camera } = useThree()
    const groupRef = React.useRef<THREE.Group>(null)
    const fitted = React.useRef(false)

    useFrame(() => {
        if (fitted.current || !groupRef.current) return

        const box = new THREE.Box3().setFromObject(groupRef.current)
        const size = box.getSize(new THREE.Vector3())
        const maxDim = Math.max(size.x, size.y, size.z)

        // Wait until model is decompressed and has real geometry
        if (maxDim < 0.01) return

        const center = box.getCenter(new THREE.Vector3())
        const scale = 3.0 / maxDim
        groupRef.current.scale.setScalar(scale)
        groupRef.current.position.set(-center.x * scale, -center.y * scale, -center.z * scale)
            ; (camera as THREE.PerspectiveCamera).lookAt(0, 0, 0)
        camera.updateProjectionMatrix()

        fitted.current = true
    })

    return <group ref={groupRef}>{children}</group>
}


function CrucifixModel() {
    const { scene } = useGLTF("/crucifix-web.glb")
    const groupRef = React.useRef<THREE.Group>(null)

    useFrame((state) => {
        if (groupRef.current) {
            // Subtle "breathing" / side-to-side rotation to feel alive without showing the back
            groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.3
        }
    })

    // Keep ALL original textures — just disable shadows for performance
    React.useMemo(() => {
        scene.traverse((child) => {
            if (child instanceof THREE.Mesh) {
                child.castShadow = false
                child.receiveShadow = false
            }
        })
    }, [scene])

    return (
        <group ref={groupRef}>
            <primitive object={scene} dispose={null} />
        </group>
    )
}

export function ThreeScene() {
    const [webglFailed, setWebglFailed] = React.useState(false)
    const containerRef = React.useRef<HTMLDivElement>(null)

    React.useEffect(() => {
        const container = containerRef.current
        if (!container) return

        const observer = new MutationObserver(() => {
            const canvas = container.querySelector("canvas")
            if (canvas) {
                canvas.addEventListener("webglcontextlost", () => setWebglFailed(true))
                observer.disconnect()
            }
        })
        observer.observe(container, { childList: true, subtree: true })
        return () => observer.disconnect()
    }, [])

    if (webglFailed) {
        return (
            <div className="w-full h-full min-h-[450px] flex items-center justify-center">
                <p className="text-white/20 text-sm italic">Loading model...</p>
            </div>
        )
    }

    return (
        <div ref={containerRef} className="w-full h-full min-h-[450px] touch-none cursor-grab active:cursor-grabbing">
            <Canvas
                shadows={false}
                dpr={[1, 1.5]}
                gl={{
                    antialias: true,
                    alpha: true,
                    powerPreference: "high-performance",
                }}
                camera={{ position: [0, 0.5, 5], fov: 50 }}
            >
                {/* Studio Lighting — replaces Environment map to avoid GPU crash */}
                <ambientLight intensity={0.6} color="#f5e6d3" />

                {/* Key Light — warm, from upper right like the reference */}
                <directionalLight position={[4, 6, 5]} intensity={2.0} color="#fff4e0" />

                {/* Fill Light — cooler, from left */}
                <directionalLight position={[-4, 3, 3]} intensity={1.0} color="#dde8f0" />

                {/* Rim/Back Light — highlights edges */}
                <directionalLight position={[0, 3, -6]} intensity={1.5} color="#ffffff" />

                {/* Bottom accent — subtle uplight for the base */}
                <pointLight position={[0, -3, 2]} intensity={0.6} color="#e8c494" distance={10} />

                {/* OrbitControls — drag to rotate, scroll to zoom */}
                <OrbitControls
                    enablePan={false}
                    enableZoom={true}
                    minPolarAngle={Math.PI / 2}
                    maxPolarAngle={Math.PI / 2}
                    minAzimuthAngle={-Math.PI / 5}
                    maxAzimuthAngle={Math.PI / 5}
                    minDistance={2}
                    maxDistance={8}
                    makeDefault
                />

                <React.Suspense fallback={<Loader />}>
                    <AutoFit>
                        <CrucifixModel />
                    </AutoFit>
                </React.Suspense>

                {/* NO Environment — it crashes WebGL on this GPU */}
            </Canvas>
        </div>
    )
}

useGLTF.preload("/crucifix-web.glb")

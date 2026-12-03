// import React, { useRef } from 'react';
// import { Canvas, useFrame } from '@react-three/fiber';
// import { Float, MeshDistortMaterial, Sphere, Torus, Octahedron } from '@react-three/drei';

// function Cyber3DCore() {
//     const coreRef = useRef();
//     const ring1Ref = useRef();
//     const ring2Ref = useRef();

//     useFrame((state, delta) => {
//         const time = state.clock.getElapsedTime();
//         if (coreRef.current) {
//             coreRef.current.rotation.x = time * 0.4;
//             coreRef.current.rotation.y = time * 0.6;
//         }
//         if (ring1Ref.current) {
//             ring1Ref.current.rotation.x = time * 0.8;
//             ring1Ref.current.rotation.y = time * 0.3;
//         }
//         if (ring2Ref.current) {
//             ring2Ref.current.rotation.y = -time * 0.7;
//             ring2Ref.current.rotation.z = time * 0.4;
//         }
//     });

//     return (
//         <Float speed={3} rotationIntensity={1.5} floatIntensity={1.5}>
//             {/* Outer Orbiting Rings */}
//             <group ref={ring1Ref}>
//                 <Torus args={[2.2, 0.02, 16, 100]}>
//                     <meshBasicMaterial color="#dc2626" wireframe />
//                 </Torus>
//             </group>

//             <group ref={ring2Ref}>
//                 <Torus args={[2.6, 0.015, 16, 100]} rotation={[Math.PI / 3, 0, 0]}>
//                     <meshBasicMaterial color="#111111" wireframe />
//                 </Torus>
//             </group>

//             {/* Central 3D Distorted Cyber Sphere */}
//             <group ref={coreRef}>
//                 <Octahedron args={[1.4, 2]}>
//                     <meshStandardMaterial
//                         color="#dc2626"
//                         wireframe
//                         roughness={0.1}
//                         metalness={0.9}
//                     />
//                 </Octahedron>

//                 <Sphere args={[0.9, 32, 32]}>
//                     <MeshDistortMaterial
//                         color="#b91c1c"
//                         distort={0.4}
//                         speed={3}
//                         roughness={0.2}
//                         metalness={0.8}
//                     />
//                 </Sphere>
//             </group>
//         </Float>
//     );
// }

// export default function Hero3DCanvas() {
//     return (
//         <div className="relative w-72 h-72 md:w-96 md:h-96 flex items-center justify-center">
//             {/* Outer Pulse Guides */}
//             <div className="absolute inset-0 rounded-full border border-red-500/20 animate-ping opacity-20" />
//             <div className="absolute inset-6 rounded-full border border-neutral-300 border-dashed animate-[spin_30s_linear_infinite]" />

//             {/* Three.js Interactive Viewport */}
//             <div className="w-full h-full cursor-grab active:cursor-grabbing z-10">
//                 <Canvas camera={{ position: [0, 0, 5.5], fov: 45 }} gl={{ alpha: true }}>
//                     <ambientLight intensity={1.5} />
//                     <directionalLight position={[4, 6, 4]} intensity={2.5} color="#ffffff" />
//                     <pointLight position={[-4, -4, -4]} intensity={2} color="#dc2626" />
//                     <Cyber3DCore />
//                 </Canvas>
//             </div>

//             {/* 3D Floating Status Badge */}
//             <div className="absolute -bottom-2 bg-white/90 backdrop-blur-md px-4 py-1.5 rounded-full border border-neutral-300 shadow-lg flex items-center gap-2 pointer-events-none z-20">
//                 <span className="w-2.5 h-2.5 rounded-full bg-red-600 animate-pulse" />
//                 <span className="text-[10px] font-mono tracking-widest text-neutral-800 uppercase font-black">
//                     3D ENGINE STREAMING
//                 </span>
//             </div>
//         </div>
//     );
// }
import React, { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sphere, Torus, Html } from '@react-three/drei';
import * as THREE from 'three';

const TECH_NODES = [
    { name: 'NODE.JS', color: '#22c55e', angle: 0, radius: 2.5, height: 0.2 },
    { name: 'EXPRESS', color: '#eab308', angle: (Math.PI / 4) * 1, radius: 2.2, height: -0.4 },
    { name: 'MONGODB', color: '#10b981', angle: (Math.PI / 4) * 2, radius: 2.6, height: 0.5 },
    { name: 'RABBITMQ', color: '#f97316', angle: (Math.PI / 4) * 3, radius: 2.3, height: -0.2 },
    { name: 'REDIS', color: '#ef4444', angle: (Math.PI / 4) * 4, radius: 2.5, height: 0.3 },
    { name: 'RAZORPAY', color: '#38bdf8', angle: (Math.PI / 4) * 5, radius: 2.1, height: -0.5 },
    { name: 'WHATSAPP API', color: '#22c55e', angle: (Math.PI / 4) * 6, radius: 2.4, height: 0.4 },
    { name: 'DIGITALOCEAN', color: '#a855f7', angle: (Math.PI / 4) * 7, radius: 2.2, height: -0.3 },
];

function InteractiveSatellite({ name, color, angle, radius, height, darkMode }) {
    const nodeRef = useRef();
    const [hovered, setHovered] = useState(false);

    useFrame(({ clock }) => {
        const time = clock.getElapsedTime() * 0.45;
        const currentAngle = angle + time;
        const x = Math.cos(currentAngle) * radius;
        const z = Math.sin(currentAngle) * radius;
        const y = height + Math.sin(time * 2 + angle) * 0.15;

        if (nodeRef.current) {
            nodeRef.current.position.set(x, y, z);
        }
    });

    return (
        <group ref={nodeRef}>
            {/* Visual Glowing Sphere for Node */}
            <Sphere
                args={[0.08, 16, 16]}
                onPointerOver={() => setHovered(true)}
                onPointerOut={() => setHovered(false)}
            >
                <meshStandardMaterial
                    color={color}
                    emissive={color}
                    emissiveIntensity={hovered ? 2.5 : 1.2}
                    roughness={0.1}
                />
            </Sphere>

            {/* HTML Floating Tech Label */}
            <Html distanceFactor={6.5} position={[0, 0.2, 0]} center transform sprite>
                <div
                    onMouseEnter={() => setHovered(true)}
                    onMouseLeave={() => setHovered(false)}
                    className={`px-2 py-0.5 rounded-md text-[9px] font-mono font-black tracking-wider uppercase whitespace-nowrap cursor-pointer transition-all duration-200 select-none ${hovered
                            ? 'scale-115 shadow-lg shadow-red-600/40 border-red-500'
                            : 'scale-100 opacity-90'
                        } ${darkMode
                            ? 'bg-black/90 text-white border border-neutral-700/80 shadow-black'
                            : 'bg-white/90 text-neutral-900 border border-neutral-300 shadow-md'
                        }`}
                    style={{ borderLeftColor: color, borderLeftWidth: '3px' }}
                >
                    {name}
                </div>
            </Html>
        </group>
    );
}

function ReactorCore({ darkMode }) {
    const ring1 = useRef();
    const ring2 = useRef();
    const ring3 = useRef();
    const pulseSphere = useRef();

    useFrame((state, delta) => {
        const t = state.clock.getElapsedTime();
        if (ring1.current) ring1.current.rotation.z += delta * 0.25;
        if (ring2.current) {
            ring2.current.rotation.x += delta * 0.35;
            ring2.current.rotation.y += delta * 0.2;
        }
        if (ring3.current) {
            ring3.current.rotation.y -= delta * 0.3;
            ring3.current.rotation.z -= delta * 0.15;
        }
        if (pulseSphere.current) {
            const s = 1 + Math.sin(t * 3) * 0.06;
            pulseSphere.current.scale.set(s, s, s);
        }
    });

    return (
        <Float speed={2} rotationIntensity={0.6} floatIntensity={0.8}>
            {/* Central Cyber Energy Sphere */}
            <Sphere ref={pulseSphere} args={[0.7, 32, 32]}>
                <meshStandardMaterial
                    color="#dc2626"
                    emissive="#b91c1c"
                    emissiveIntensity={1.2}
                    roughness={0.2}
                    metalness={0.8}
                />
            </Sphere>

            {/* Orbit Track Rings */}
            <group ref={ring1} rotation={[Math.PI / 2.5, 0, 0]}>
                <Torus args={[2.5, 0.008, 16, 120]}>
                    <meshBasicMaterial color={darkMode ? '#ffffff' : '#dc2626'} transparent opacity={0.35} />
                </Torus>
            </group>

            <group ref={ring2} rotation={[Math.PI / 4, Math.PI / 6, 0]}>
                <Torus args={[2.2, 0.006, 16, 120]}>
                    <meshBasicMaterial color="#dc2626" transparent opacity={0.4} />
                </Torus>
            </group>

            <group ref={ring3} rotation={[-Math.PI / 3, 0, Math.PI / 5]}>
                <Torus args={[2.8, 0.005, 16, 120]}>
                    <meshBasicMaterial color={darkMode ? '#9ca3af' : '#111111'} transparent opacity={0.25} />
                </Torus>
            </group>

            {/* Orbiting Satellites */}
            {TECH_NODES.map((tech) => (
                <InteractiveSatellite key={tech.name} {...tech} darkMode={darkMode} />
            ))}
        </Float>
    );
}

export default function Hero3DCanvas({ darkMode }) {
    return (
        <div className="relative w-full max-w-[540px] h-[250px] sm:h-[340px] lg:h-[360px] xl:h-[400px] mx-auto flex items-center justify-center overflow-hidden select-none">
            {/* Ambient background glow ring */}
            <div className="absolute w-48 h-48 sm:w-72 sm:h-72 rounded-full bg-red-600/10 blur-3xl pointer-events-none" />

            {/* WebGL 3D Canvas */}
            <Canvas
                camera={{ position: [0, 0, 8.2], fov: 45 }}
                gl={{ alpha: true, antialias: true }}
                className="cursor-grab active:cursor-grabbing"
            >
                <ambientLight intensity={1.5} />
                <pointLight position={[5, 5, 5]} intensity={2.5} color="#ffffff" />
                <pointLight position={[-5, -5, -5]} intensity={2} color="#dc2626" />
                <ReactorCore darkMode={darkMode} />
            </Canvas>
        </div>
    );
}
// import React, { useRef, useMemo, useEffect } from 'react';
// import { Canvas, useFrame } from '@react-three/fiber';
// import { Points, PointMaterial } from '@react-three/drei';

// function ParticleField() {
//     const ref = useRef();

//     // Generate random 3D particle positions
//     const count = 750;
//     const positions = useMemo(() => {
//         const pos = new Float32Array(count * 3);
//         for (let i = 0; i < count * 3; i += 3) {
//             pos[i] = (Math.random() - 0.5) * 25;
//             pos[i + 1] = (Math.random() - 0.5) * 25;
//             pos[i + 2] = (Math.random() - 0.5) * 15;
//         }
//         return pos;
//     }, []);

//     useFrame((state, delta) => {
//         if (ref.current) {
//             ref.current.rotation.y += delta * 0.04;
//             ref.current.rotation.x += delta * 0.02;
//         }
//     });

//     return (
//         <group rotation={[0, 0, Math.PI / 4]}>
//             <Points ref={ref} positions={positions} stride={3} frustumCulled={false}>
//                 <PointMaterial
//                     transparent
//                     color="#dc2626"
//                     size={0.06}
//                     sizeAttenuation={true}
//                     depthWrite={false}
//                     opacity={0.65}
//                 />
//             </Points>
//         </group>
//     );
// }

// function CodeMatrixRain() {
//     const canvasRef = useRef(null);

//     useEffect(() => {
//         const canvas = canvasRef.current;
//         if (!canvas) return;
//         const ctx = canvas.getContext('2d');

//         let animationFrameId;
//         const resize = () => {
//             canvas.width = window.innerWidth;
//             canvas.height = window.innerHeight;
//         };
//         resize();
//         window.addEventListener('resize', resize);

//         const chars = '01{}[]<>$#!*+=~_HAREESH_JR_PORTFOLIO_DOCKER_K8S_NODE_EXPRESS';
//         const fontSize = 13;
//         const columns = Math.floor(canvas.width / fontSize);
//         const drops = Array(columns).fill(1);

//         const render = () => {
//             ctx.fillStyle = 'rgba(248, 246, 242, 0.08)'; // Light cream trail effect
//             ctx.fillRect(0, 0, canvas.width, canvas.height);

//             ctx.fillStyle = '#dc2626';
//             ctx.font = `${fontSize}px monospace`;

//             for (let i = 0; i < drops.length; i++) {
//                 const text = chars[Math.floor(Math.random() * chars.length)];
//                 ctx.globalAlpha = Math.random() * 0.15 + 0.05; // Subtle background opacity
//                 ctx.fillText(text, i * fontSize, drops[i] * fontSize);

//                 if (drops[i] * fontSize > canvas.height && Math.random() > 0.985) {
//                     drops[i] = 0;
//                 }
//                 drops[i]++;
//             }
//             ctx.globalAlpha = 1.0;
//             animationFrameId = requestAnimationFrame(render);
//         };

//         render();

//         return () => {
//             cancelAnimationFrame(animationFrameId);
//             window.removeEventListener('resize', resize);
//         };
//     }, []);

//     return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none opacity-40 z-0" />;
// }

// export default function Background3DStream() {
//     return (
//         <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
//             {/* 1. Code Stream Matrix Layer */}
//             <CodeMatrixRain />

//             {/* 2. WebGL 3D Floating Particle Constellation */}
//             <div className="absolute inset-0 w-full h-full opacity-60">
//                 <Canvas camera={{ position: [0, 0, 8], fov: 60 }} gl={{ alpha: true }}>
//                     <ParticleField />
//                 </Canvas>
//             </div>

//             {/* 3. Subtle grid overlay */}
//             <div
//                 className="absolute inset-0 opacity-[0.03] pointer-events-none"
//                 style={{
//                     backgroundImage: `linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)`,
//                     backgroundSize: '40px 40px',
//                 }}
//             />
//         </div>
//     );
// }


import React, { useRef, useMemo, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Points, PointMaterial } from '@react-three/drei';

function ParticleField({ darkMode }) {
    const ref = useRef();

    const count = 800;
    const positions = useMemo(() => {
        const pos = new Float32Array(count * 3);
        for (let i = 0; i < count * 3; i += 3) {
            pos[i] = (Math.random() - 0.5) * 26;
            pos[i + 1] = (Math.random() - 0.5) * 26;
            pos[i + 2] = (Math.random() - 0.5) * 16;
        }
        return pos;
    }, []);

    useFrame((state, delta) => {
        if (ref.current) {
            ref.current.rotation.y += delta * 0.03;
            ref.current.rotation.x += delta * 0.02;
        }
    });

    return (
        <group rotation={[0, 0, Math.PI / 4]}>
            <Points ref={ref} positions={positions} stride={3} frustumCulled={false}>
                <PointMaterial
                    transparent
                    color="#dc2626"
                    size={darkMode ? 0.07 : 0.05}
                    sizeAttenuation={true}
                    depthWrite={false}
                    opacity={darkMode ? 0.85 : 0.55}
                />
            </Points>
        </group>
    );
}

function CodeMatrixRain({ darkMode }) {
    const canvasRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');

        let animationFrameId;
        const resize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };
        resize();
        window.addEventListener('resize', resize);

        const chars = '01{}[]<>$#!*+=~_HAREESH_JR_PORTFOLIO_DOCKER_NODE_EXPRESS_MONGODB';
        const fontSize = 13;
        const columns = Math.floor(canvas.width / fontSize);
        const drops = Array(columns).fill(1);

        const render = () => {
            ctx.fillStyle = darkMode ? 'rgba(10, 10, 12, 0.12)' : 'rgba(248, 246, 242, 0.10)';
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            ctx.fillStyle = '#dc2626';
            ctx.font = `${fontSize}px monospace`;

            for (let i = 0; i < drops.length; i++) {
                const text = chars[Math.floor(Math.random() * chars.length)];
                ctx.globalAlpha = darkMode ? (Math.random() * 0.25 + 0.08) : (Math.random() * 0.15 + 0.04);
                ctx.fillText(text, i * fontSize, drops[i] * fontSize);

                if (drops[i] * fontSize > canvas.height && Math.random() > 0.985) {
                    drops[i] = 0;
                }
                drops[i]++;
            }
            ctx.globalAlpha = 1.0;
            animationFrameId = requestAnimationFrame(render);
        };

        render();

        return () => {
            cancelAnimationFrame(animationFrameId);
            window.removeEventListener('resize', resize);
        };
    }, [darkMode]);

    return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none z-0" />;
}

export default function Background3DStream({ darkMode }) {
    return (
        <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
            <CodeMatrixRain darkMode={darkMode} />

            <div className="absolute inset-0 w-full h-full">
                <Canvas camera={{ position: [0, 0, 8], fov: 60 }} gl={{ alpha: true }}>
                    <ParticleField darkMode={darkMode} />
                </Canvas>
            </div>

            <div
                className={`absolute inset-0 pointer-events-none ${darkMode ? 'opacity-[0.06]' : 'opacity-[0.03]'}`}
                style={{
                    backgroundImage: `linear-gradient(${darkMode ? '#fff' : '#000'} 1px, transparent 1px), linear-gradient(90deg, ${darkMode ? '#fff' : '#000'} 1px, transparent 1px)`,
                    backgroundSize: '40px 40px',
                }}
            />
        </div>
    );
}
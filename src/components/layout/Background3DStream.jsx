import { useRef, useMemo, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Points, PointMaterial } from '@react-three/drei';
import { useReducedMotion } from '../../hooks/useReducedMotion';

const PARTICLE_COUNT = 800;

/**
 * Pure deterministic PRNG so particle coordinates remain stable across renders.
 */
function createParticlePositions(count) {
    const pos = new Float32Array(count * 3);
    let seed = 1337;
    const nextRand = () => {
        seed = (seed * 1664525 + 1013904223) % 4294967296;
        return seed / 4294967296;
    };

    for (let i = 0; i < count * 3; i += 3) {
        pos[i] = (nextRand() - 0.5) * 26;
        pos[i + 1] = (nextRand() - 0.5) * 26;
        pos[i + 2] = (nextRand() - 0.5) * 16;
    }
    return pos;
}

function ParticleField({ darkMode, reducedMotion }) {
    const ref = useRef();
    const positions = useMemo(() => createParticlePositions(PARTICLE_COUNT), []);

    useFrame((_state, delta) => {
        if (reducedMotion || !ref.current) return;
        ref.current.rotation.y += delta * 0.03;
        ref.current.rotation.x += delta * 0.02;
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

function CodeMatrixRain({ darkMode, reducedMotion }) {
    const canvasRef = useRef(null);

    useEffect(() => {
        if (reducedMotion) return undefined;

        const canvas = canvasRef.current;
        if (!canvas) return undefined;
        const ctx = canvas.getContext('2d');
        if (!ctx) return undefined;

        let animationFrameId;
        let lastFrameTime = 0;
        const frameInterval = 42; // ~24fps for subtle matrix rain without high GPU/CPU load
        const fontSize = 13;
        let drops = [];

        const resize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            const columns = Math.max(1, Math.floor(canvas.width / fontSize));
            drops = Array(columns).fill(1);
        };

        resize();
        window.addEventListener('resize', resize);

        const chars = '01{}[]<>$#!*+=~_HAREESH_JR_PORTFOLIO_DOCKER_NODE_EXPRESS_MONGODB';

        const render = (timestamp) => {
            if (!document.hidden && timestamp - lastFrameTime >= frameInterval) {
                lastFrameTime = timestamp;
                ctx.fillStyle = darkMode ? 'rgba(10, 10, 12, 0.12)' : 'rgba(248, 246, 242, 0.10)';
                ctx.fillRect(0, 0, canvas.width, canvas.height);

                ctx.fillStyle = '#dc2626';
                ctx.font = `${fontSize}px monospace`;

                for (let i = 0; i < drops.length; i += 1) {
                    const text = chars[Math.floor(Math.random() * chars.length)];
                    ctx.globalAlpha = darkMode
                        ? Math.random() * 0.25 + 0.08
                        : Math.random() * 0.15 + 0.04;
                    ctx.fillText(text, i * fontSize, drops[i] * fontSize);

                    if (drops[i] * fontSize > canvas.height && Math.random() > 0.985) {
                        drops[i] = 0;
                    }
                    drops[i] += 1;
                }
                ctx.globalAlpha = 1.0;
            }

            animationFrameId = requestAnimationFrame(render);
        };

        animationFrameId = requestAnimationFrame(render);

        return () => {
            cancelAnimationFrame(animationFrameId);
            window.removeEventListener('resize', resize);
        };
    }, [darkMode, reducedMotion]);

    if (reducedMotion) {
        return null;
    }

    return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none z-0" />;
}

export default function Background3DStream({ darkMode }) {
    const reducedMotion = useReducedMotion();

    return (
        <div aria-hidden="true" className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
            <CodeMatrixRain darkMode={darkMode} reducedMotion={reducedMotion} />

            {!reducedMotion && (
                <div className="absolute inset-0 w-full h-full">
                    <Canvas
                        camera={{ position: [0, 0, 8], fov: 60 }}
                        gl={{ alpha: true, powerPreference: 'low-power' }}
                        dpr={[1, 1.5]}
                    >
                        <ParticleField darkMode={darkMode} reducedMotion={reducedMotion} />
                    </Canvas>
                </div>
            )}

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

"use client";

import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { useTheme } from './ThemeProvider';

const WaveBackground: React.FC = () => {
    const { theme } = useTheme();
    const [prevTheme, setPrevTheme] = useState(theme);
    const containerRef = useRef<HTMLDivElement>(null);
    const sweepRef = useRef<HTMLDivElement>(null);
    const svgRef = useRef<SVGSVGElement>(null);
    const pathRef = useRef<SVGPathElement>(null);

    // High-end Wave Reveal Animation
    useEffect(() => {
        if (theme === prevTheme) return;

        const isDark = theme === "dark";
        const sweepColor = isDark ? "#0a0a0a" : "#f8fafc";

        // Step 1: Prepare the sweep layer
        // We want the wave to sweep from left to right.
        // The layer is initially at -100% X.

        const ctx = gsap.context(() => {
            const tl = gsap.timeline({
                onComplete: () => {
                    setPrevTheme(theme);
                    // Hide transition layer after sweep
                    gsap.set(sweepRef.current, { x: "-100%" });
                }
            });

            // Update color for the sweep
            gsap.set(pathRef.current, { fill: sweepColor });
            gsap.set(sweepRef.current, { visibility: "visible" });

            // The actual sweep animation
            tl.to(sweepRef.current, {
                x: "0%",
                duration: 1.2,
                ease: "power2.inOut"
            });

            // Morph the wave path during motion for "liquid" effect
            tl.to(pathRef.current, {
                attr: { d: getWavePath(true) },
                duration: 0.6,
                yoyo: true,
                repeat: 1,
                ease: "sine.inOut"
            }, 0);

            // Once the wave covers a lot of the screen (around 0.8s), 
            // the actual page background should have updated (it does via body transition).
            // The wave then continues to exit to the right.
            tl.to(sweepRef.current, {
                x: "100%",
                duration: 1.2,
                ease: "power2.inOut"
            }, "+=0.1");

        }, containerRef);

        return () => ctx.revert();
    }, [theme]);

    // Ambient bottom waves (constant liquid feel)
    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.to(".ambient-liquid", {
                x: "-25%",
                duration: 15,
                repeat: -1,
                ease: "linear",
            });
            gsap.to(".ambient-liquid", {
                y: "+=30",
                duration: 5,
                repeat: -1,
                yoyo: true,
                ease: "sine.inOut",
            });
        }, containerRef);
        return () => ctx.revert();
    }, []);

    const getWavePath = (distorted = false) => {
        // A vertical wave used as the "leading edge" of the sweep
        const h = 100;
        const w = 150; // The SVG is 150x100
        if (distorted) {
            return `M0,0 L120,0 Q160,25 100,50 T130,100 L0,100 Z`;
        }
        return `M0,0 L130,0 Q160,25 130,50 T130,100 L0,100 Z`;
    };

    return (
        <div ref={containerRef} className="fixed inset-0 pointer-events-none z-[-1] overflow-hidden select-none">

            {/* 1. Ambient Background Layer */}
            <div className="absolute inset-x-0 bottom-0 h-[400px] opacity-10">
                <svg className="ambient-liquid absolute bottom-0 left-0 w-[200%] h-full" viewBox="0 0 1440 320" preserveAspectRatio="none">
                    <path fill={theme === 'dark' ? '#171717' : '#d9eafd'} d="M0,224L60,213.3C120,203,240,181,360,181.3C480,181,600,203,720,208C840,213,960,203,1080,197.3C1200,192,1320,224,1380,240L1440,256L1440,320L1380,320C1320,320,1200,320,1080,320C960,320,840,320,720,320C600,320,480,320,360,320C240,320,120,320,60,320L0,320Z"></path>
                </svg>
            </div>

            {/* 2. Theme Transition Sweep Layer */}
            <div
                ref={sweepRef}
                className="absolute inset-y-0 left-0 w-full invisible"
                style={{ transform: "translateX(-100%)" }}
            >
                <svg
                    ref={svgRef}
                    className="w-[120%] h-full transform scale-x-[1.2]"
                    viewBox="0 0 150 100"
                    preserveAspectRatio="none"
                >
                    <path
                        ref={pathRef}
                        d={getWavePath()}
                        filter="drop-shadow(15px 0 25px rgba(0,0,0,0.15))"
                    />
                </svg>
            </div>
        </div>
    );
};

export default WaveBackground;

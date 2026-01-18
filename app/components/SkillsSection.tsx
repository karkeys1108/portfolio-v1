"use client";

import React, { useEffect, useRef } from "react";
import styles from "./SkillsSection.module.css";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import { animate, stagger, utils, svg } from "animejs";

if (typeof window !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
}

const skills = [
    {
        title: "Frontend Development",
        items: ["HTML", "CSS", "JavaScript", "React", "Next.js", "Zustand", "Tailwind CSS", "Framer Motion", "SSR", "Git", "GitHub", "Postman", "VS Code", "Figma", "Git", "GitHub", "Postman", "VS Code", "Figma"],
    },
    {
        title: "Backend & Database",
        items: ["Node.js", "Express", "REST API", "JWT / OAuth", "Postgres", "Prisma ORM", "Stripe", "Git", "GitHub", "Postman", "VS Code", "Figma", "Git", "GitHub", "Postman", "VS Code", "Figma"],
    },
    {
        title: "Cloud & DevOps",
        items: ["Vercel", "Linux", "VPS", "CI/CD", "Env Config", "Git", "GitHub", "Postman", "VS Code", "Figma", "Git", "GitHub", "Postman", "VS Code", "Figma"],
    },
    {
        title: "Tools & Workspace",
        items: ["Git", "GitHub", "Postman", "VS Code", "Figma", "Git", "GitHub", "Postman", "VS Code", "Figma", "Git", "GitHub", "Postman", "VS Code", "Figma"],
    },
    {
        title: "Programming Languages",
        items: ["JavaScript", "TypeScript", "Python", "Go"],
    },
];

export default function SkillsSection() {
    const ref = useRef<HTMLDivElement>(null);
    const svgRef = useRef<SVGSVGElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from(`.${styles.card}`, {
                opacity: 0,
                y: 25,
                stagger: 0.12,
                duration: 0.7,
                ease: "power2.out",
                scrollTrigger: {
                    trigger: ref.current,
                    start: "top 70%",
                },
            });
        }, ref);

        // Anime.js line drawing animation using svg.createDrawable
        if (svgRef.current) {
            const lines = svgRef.current.querySelectorAll('line');

            // Animate each line with drawing effect
            lines.forEach((line, index) => {
                animate(svg.createDrawable(line), {
                    draw: '0 1',
                    duration: 2000,
                    delay: index * 150,
                    ease: 'linear',
                    loop: true,
                });
            });
        }

        return () => ctx.revert();
    }, []);

    return (
        <section className={styles.section} ref={ref} id="skills">
            <div className={styles.wrapper}>
                <div className={styles.title}>MY SKILLS</div>

                {/* SVG Connector Lines */}
                <svg ref={svgRef} className={styles.svgContainer} style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}>
                    {/* Central vertical line from title */}
                    <line x1="50%" y1="60" x2="50%" y2="130" className={styles.connectorLine} />

                    {/* Horizontal line across */}
                    <line x1="15%" y1="130" x2="85%" y2="130" className={styles.connectorLine} />

                    {/* Lines to Row 1 - Left card */}
                    <line x1="25%" y1="130" x2="25%" y2="180" className={styles.connectorLine} />

                    {/* Lines to Row 1 - Right card */}
                    <line x1="75%" y1="130" x2="75%" y2="180" className={styles.connectorLine} />

                    {/* Vertical line down to Row 2 */}
                    <line x1="50%" y1="130" x2="50%" y2="380" className={styles.connectorLine} />

                    {/* Horizontal line for Row 2 */}
                    <line x1="15%" y1="380" x2="85%" y2="380" className={styles.connectorLine} />

                    {/* Lines to Row 2 - Left card */}
                    <line x1="25%" y1="380" x2="25%" y2="430" className={styles.connectorLine} />

                    {/* Lines to Row 2 - Right card */}
                    <line x1="75%" y1="380" x2="75%" y2="430" className={styles.connectorLine} />

                    {/* Line to bottom center card */}
                    <line x1="50%" y1="380" x2="50%" y2="630" className={styles.connectorLine} />
                </svg>

                {/* Row 1 */}
                <div className={styles.row}>
                    <Card {...skills[0]} />
                    <Card {...skills[1]} />
                </div>

                <div style={{ height: '60px' }} />

                {/* Row 2 */}
                <div className={styles.row}>
                    <Card {...skills[2]} />
                    <Card {...skills[3]} />
                </div>

                <div style={{ height: '60px' }} />

                {/* Bottom */}
                <div className={styles.centerRow}>
                    <Card {...skills[4]} />
                </div>
            </div>
        </section>
    );
}

const Card = ({ title, items }: { title: string; items: string[] }) => (
    <div className={styles.card}>
        <h3>{title}</h3>
        <div className={styles.tags}>
            {items.map((item) => (
                <span key={item}>{item}</span>
            ))}
        </div>
    </div>
);

"use client";

import { useState, useEffect } from "react";
import styles from "./HeroSection.module.css";

export default function HeroSection() {
    const [displayedText, setDisplayedText] = useState("");
    const fullText = "I'm Karthikeyan";
    const [hasTyped, setHasTyped] = useState(false);
    const [currentTimelineIndex, setCurrentTimelineIndex] = useState(0);

    useEffect(() => {
        // Check if typing animation has already been shown
        const typingComplete = sessionStorage.getItem("typingComplete");

        if (typingComplete) {
            setDisplayedText(fullText);
            setHasTyped(true);
            return;
        }

        let currentIndex = 0;
        const typingInterval = setInterval(() => {
            if (currentIndex <= fullText.length) {
                setDisplayedText(fullText.slice(0, currentIndex));
                currentIndex++;
            } else {
                clearInterval(typingInterval);
                setHasTyped(true);
                sessionStorage.setItem("typingComplete", "true");
            }
        }, 100); // 100ms per character

        return () => clearInterval(typingInterval);
    }, []);

    // Timeline rotation effect
    useEffect(() => {
        const rotationInterval = setInterval(() => {
            setCurrentTimelineIndex((prev) => (prev + 1) % timeline.length);
        }, 3000); // Change every 3 seconds

        return () => clearInterval(rotationInterval);
    }, []);

    const timeline = [
        { role: "Java Developer", year: "2025" },
        { role: "Web Developer", year: "2024" },
        { role: "UI/UX Designer", year: "2023" },
    ];

    const currentItem = timeline[currentTimelineIndex];

    return (
        <section className={styles.heroSection} id="home">
            <div className={styles.container}>
                {/* Vertical Timeline - Left Side */}
                <div className={styles.timeline}>
                    {/* Segmented vertical line */}
                    <div className={styles.timelineSegments}>
                        {/* Top 10% line */}
                        <div className={styles.timelineLineTop} />

                        {/* 10% Year text at TOP */}
                        <span className={styles.timelineYear} key={`year-${currentTimelineIndex}`}>{currentItem.year}</span>

                        {/* Middle 40% line */}
                        <div className={styles.timelineLineMiddle} />

                        {/* 30% Role text at BOTTOM */}
                        <span className={styles.timelineRole} key={`role-${currentTimelineIndex}`}>{currentItem.role}</span>

                        {/* Bottom 10% line */}
                        <div className={styles.timelineLineBottom} />
                    </div>
                </div>

                {/* Center - Text Content */}
                <div className={styles.textContent}>
                    <h1 className={styles.title}>
                        <span className={styles.greeting}>Hello</span>
                        <span className={styles.name}>
                            {displayedText}
                            {!hasTyped && <span className={styles.cursor}>|</span>}
                        </span>
                    </h1>
                </div>

                {/* Right Side - Image */}
                <div className={styles.imageContent}>
                    {/* Decorative SVG Lines Behind Image */}
                    <svg className={styles.decorativeSvg} viewBox="0 0 600 600" fill="none" xmlns="http://www.w3.org/2000/svg">
                        {/* Free-flowing curved line 1 */}
                        <path
                            d="M50 300 Q150 100, 300 200 T550 300"
                            stroke="var(--text-accent)"
                            strokeWidth="2"
                            opacity="0.3"
                            className={styles.svgLine1}
                        />
                        {/* Free-flowing curved line 2 */}
                        <path
                            d="M100 150 Q250 50, 400 150 T600 250"
                            stroke="var(--text-accent)"
                            strokeWidth="2"
                            opacity="0.25"
                            className={styles.svgLine2}
                        />
                        {/* Free-flowing curved line 3 */}
                        <path
                            d="M0 400 Q200 300, 350 400 T600 450"
                            stroke="var(--text-accent)"
                            strokeWidth="2"
                            opacity="0.2"
                            className={styles.svgLine3}
                        />
                        {/* Free-flowing curved line 4 */}
                        <path
                            d="M50 500 Q180 420, 320 480 T550 520"
                            stroke="var(--text-accent)"
                            strokeWidth="2"
                            opacity="0.15"
                            className={styles.svgLine4}
                        />
                        {/* Free-flowing curved line 5 */}
                        <path
                            d="M100 50 Q300 150, 450 100 T600 150"
                            stroke="var(--text-accent)"
                            strokeWidth="2"
                            opacity="0.2"
                            className={styles.svgLine5}
                        />
                    </svg>

                    <div className={styles.imageWrapper}>
                        <div className={styles.imageGlow} />
                        <div className={styles.imagePlaceholder}>
                            {/* Placeholder for hero image */}
                            <div className={styles.placeholderContent}>
                                <svg
                                    width="200"
                                    height="200"
                                    viewBox="0 0 200 200"
                                    fill="none"
                                    xmlns="http://www.w3.org/2000/svg"
                                >
                                    <circle cx="100" cy="100" r="80" fill="url(#gradient)" />
                                    <defs>
                                        <linearGradient
                                            id="gradient"
                                            x1="0"
                                            y1="0"
                                            x2="200"
                                            y2="200"
                                        >
                                            <stop offset="0%" stopColor="var(--text-accent)" />
                                            <stop offset="100%" stopColor="var(--text-main)" />
                                        </linearGradient>
                                    </defs>
                                </svg>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

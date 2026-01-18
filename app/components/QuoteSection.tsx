"use client";

import { useEffect, useRef, useState } from 'react';
import styles from './QuoteSection.module.css';

export default function QuoteSection() {
    const sectionRef = useRef<HTMLElement>(null);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    observer.disconnect(); // Run animation once
                }
            },
            {
                threshold: 0.3 // Trigger when 30% visible
            }
        );

        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }

        return () => observer.disconnect();
    }, []);

    return (
        <section ref={sectionRef} className={`${styles.quoteSection} ${isVisible ? styles.sectionVisible : ''}`}>
            {/* Grid Background */}
            <div className={`${styles.gridBackground} ${isVisible ? styles.gridVisible : ''}`} />

            {/* Large Decorative Quote Symbol */}
            <div className={`${styles.quoteSymbol} ${isVisible ? styles.symbolVisible : ''}`}>“</div>

            {/* Content */}
            <div className={styles.content}>
                <h2 className={`${styles.quoteText} ${isVisible ? styles.textVisible : ''}`}>
                    <span className={styles.quoteMarkLeft}>“</span>
                    First, solve the problem.<br />Then, write the code.
                    <span className={styles.quoteMarkRight}>”</span>
                </h2>

                <p className={`${styles.author} ${isVisible ? styles.authorVisible : ''}`}>
                    — John Johnson
                </p>
            </div>
        </section>
    );
}

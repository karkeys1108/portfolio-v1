"use client";

import { useState } from "react";
import styles from "./Navbar.module.css";

export default function Navbar() {
    const [hoveredItem, setHoveredItem] = useState<string | null>(null);

    const navItems = [
        { name: "Home", href: "#home" },
        { name: "About", href: "#about" },
        { name: "Works", href: "#works" },
        { name: "Contact", href: "#contact" },
    ];

    return (
        <nav className={styles.navbar}>
            <ul className={styles.navList}>
                {navItems.map((item) => (
                    <li key={item.name} className={styles.navItem}>
                        <a
                            href={item.href}
                            className={styles.navLink}
                            onMouseEnter={() => setHoveredItem(item.name)}
                            onMouseLeave={() => setHoveredItem(null)}
                        >
                            {item.name}
                            <span
                                className={`${styles.underline} ${hoveredItem === item.name ? styles.underlineActive : ""
                                    }`}
                            />
                        </a>
                    </li>
                ))}
            </ul>
        </nav>
    );
}

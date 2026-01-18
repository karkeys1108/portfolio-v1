"use client";

import { ThemeProvider } from "./ThemeProvider";
import WaveBackground from "./WaveBackground";

export default function ClientLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <ThemeProvider>
            <WaveBackground />
            {children}
        </ThemeProvider>
    );
}

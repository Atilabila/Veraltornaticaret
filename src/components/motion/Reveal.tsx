"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { m, useInView, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

type RevealProps = {
    children: ReactNode;
    className?: string;
    delay?: number;
    y?: number;
    once?: boolean;
    as?: "div" | "section" | "li" | "article";
};

/**
 * SSR-safe reveal wrapper.
 * Content is always rendered at opacity: 1 in SSR HTML and on initial paint
 * so Googlebot, fast scrollers, and anchor jumps never hit an invisible opacity: 0 trap.
 */
export function Reveal({
    children,
    className,
    delay = 0,
    y = 14,
    once = true,
    as = "div",
}: RevealProps) {
    const ref = useRef<HTMLElement | null>(null);
    const inView = useInView(ref, { once, amount: "some" });
    const reduce = useReducedMotion();
    const [settled, setSettled] = useState(true);

    useEffect(() => {
        if (reduce) {
            setSettled(true);
            return;
        }
        const el = ref.current;
        if (!el) return;

        // Only apply subtle vertical settle if strictly below the current viewport
        const rect = el.getBoundingClientRect();
        if (rect.top > window.innerHeight * 1.05) {
            setSettled(false);
        }

        // Safety fallback so nothing can ever remain offset on fast scroll
        const timer = window.setTimeout(() => setSettled(true), 1000);
        return () => window.clearTimeout(timer);
    }, [reduce]);

    useEffect(() => {
        if (inView) {
            setSettled(true);
        }
    }, [inView]);

    const offsetY = reduce || settled || inView ? 0 : Math.min(Math.max(y, 0), 12);

    const sharedProps = {
        className: cn(className),
        initial: false as const,
        animate: { opacity: 1, y: offsetY },
        transition: { duration: 0.45, delay: settled ? 0 : Math.min(delay, 0.2), ease: [0.16, 1, 0.3, 1] as const },
    };

    const setElRef = (node: HTMLElement | null) => {
        ref.current = node;
    };

    if (as === "li") return <m.li ref={setElRef} {...sharedProps}>{children}</m.li>;
    if (as === "section") return <m.section ref={setElRef} {...sharedProps}>{children}</m.section>;
    if (as === "article") return <m.article ref={setElRef} {...sharedProps}>{children}</m.article>;
    return <m.div ref={setElRef} {...sharedProps}>{children}</m.div>;
}

"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import s from "./portfolio.module.css";

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Opening sequence: the Asygnuz logo draws in at the center, then grows and dissolves
 * into the hero, where the same logo lives on as the background mark.
 */
export default function Intro({ onDone }: { onDone: () => void }) {
    const reduce = useReducedMotion();
    const [phase, setPhase] = useState<"draw" | "leave" | "gone">("draw");

    useEffect(() => {
        const hold = reduce ? 250 : 1350;
        const exit = reduce ? 200 : 850;
        document.documentElement.style.overflow = "hidden";
        const t1 = setTimeout(() => setPhase("leave"), hold);
        const t2 = setTimeout(() => {
            setPhase("gone");
            document.documentElement.style.overflow = "";
            onDone();
        }, hold + exit);
        return () => {
            clearTimeout(t1);
            clearTimeout(t2);
            document.documentElement.style.overflow = "";
        };
    }, [onDone, reduce]);

    return (
        <AnimatePresence>
            {phase !== "gone" && (
                <motion.div
                    className={s.intro}
                    aria-hidden="true"
                    initial={{ opacity: 1 }}
                    animate={{ opacity: phase === "leave" ? 0 : 1 }}
                    transition={{ duration: 0.75, ease: EASE, delay: phase === "leave" ? 0.1 : 0 }}
                >
                    <motion.div
                        className={s.introLogo}
                        initial={{ clipPath: "inset(0 100% 0 0)", opacity: 0.4 }}
                        animate={
                            phase === "draw"
                                ? { clipPath: "inset(0 0% 0 0)", opacity: 1, scale: 1 }
                                : { clipPath: "inset(0 0% 0 0)", opacity: 0, scale: 2.6 }
                        }
                        transition={
                            phase === "draw"
                                ? { duration: reduce ? 0 : 0.9, ease: EASE }
                                : { duration: 0.85, ease: EASE }
                        }
                    />
                    <motion.span
                        className={s.introBar}
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1, opacity: phase === "leave" ? 0 : 1 }}
                        transition={{ duration: reduce ? 0 : 1.2, ease: EASE }}
                    />
                </motion.div>
            )}
        </AnimatePresence>
    );
}

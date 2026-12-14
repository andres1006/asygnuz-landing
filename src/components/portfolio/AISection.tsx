"use client";

import { motion } from "framer-motion";
import { Icon } from "./Icons";
import type { CapabilityIcon } from "./data";
import s from "./portfolio.module.css";

const EASE = [0.22, 1, 0.36, 1] as const;

const STEPS = ["Brief", "Primera versión", "Ajustes", "Entrega"];

const USES: { icon: CapabilityIcon; title: string; detail: string }[] = [
    {
        icon: "app",
        title: "Desarrollo",
        detail: "Agentes de IA escriben, revisan y prueban código con nuestros ingenieros. Ves avances en días, no en meses.",
    },
    {
        icon: "camera",
        title: "Marketing",
        detail: "Guiones, edición de video, color y música asistidos por IA. Más piezas por jornada y más versiones para elegir.",
    },
    {
        icon: "automation",
        title: "Operación",
        detail: "Automatizaciones y agentes que responden, hacen seguimiento a cada lead y arman el informe del mes.",
    },
];

const STACK = ["Claude", "n8n", "Higgsfield", "ElevenLabs", "Next.js", "Supabase"];

export default function AISection() {
    return (
        <section id="ia" className={`${s.section} ${s.sectionDark} ${s.ai}`} aria-labelledby="ia-title">
            <div className={s.aiGlow} aria-hidden="true" />
            <div className={s.wrap}>
                <div className={s.sectionHead}>
                    <h2 id="ia-title" className={s.sectionTitle}>
                        Un equipo impulsado por IA
                    </h2>
                    <p className={s.sectionLede}>
                        La IA hace el trabajo repetitivo y nosotros nos dedicamos a decidir. Por eso entregamos mucho
                        más rápido que una agencia tradicional, sin bajar el cuidado.
                    </p>
                </div>

                <div className={s.aiGrid}>
                    <figure className={s.race}>
                        <figcaption className={s.raceCaption}>Del brief a la entrega</figcaption>
                        <Lane label="Agencia tradicional" duration={6} tone="slow" />
                        <Lane label="Asygnuz con IA" duration={1.8} tone="fast" />
                        <ol className={s.raceSteps} aria-hidden="true">
                            {STEPS.map((step) => (
                                <li key={step}>{step}</li>
                            ))}
                        </ol>
                        <p className={s.raceNote}>Comparación ilustrativa del mismo proceso.</p>
                    </figure>

                    <motion.div
                        className={s.proof}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.5 }}
                        transition={{ duration: 0.7, ease: EASE }}
                    >
                        <p className={s.proofNumber}>7</p>
                        <p className={s.proofText}>
                            versiones de un mismo reel de One Star en un solo día, cada una con los ajustes del cliente.
                        </p>
                    </motion.div>
                </div>

                <ul className={s.aiUses}>
                    {USES.map((use, i) => (
                        <motion.li
                            key={use.title}
                            className={s.aiUse}
                            initial={{ opacity: 0, y: 18 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.4 }}
                            transition={{ duration: 0.6, ease: EASE, delay: i * 0.1 }}
                        >
                            <span className={s.capIcon}>
                                <Icon name={use.icon} />
                            </span>
                            <h3 className={s.capCardTitle}>{use.title} con IA</h3>
                            <p className={s.capCardDetail}>{use.detail}</p>
                        </motion.li>
                    ))}
                </ul>

                <div className={s.stack}>
                    <p>Herramientas con las que trabajamos</p>
                    <ul>
                        {STACK.map((tool) => (
                            <li key={tool}>{tool}</li>
                        ))}
                    </ul>
                </div>
            </div>
        </section>
    );
}

function Lane({ label, duration, tone }: { label: string; duration: number; tone: "slow" | "fast" }) {
    return (
        <div className={`${s.lane} ${tone === "fast" ? s.laneFast : s.laneSlow}`}>
            <span className={s.laneLabel}>{label}</span>
            <span className={s.laneTrack}>
                <motion.span
                    className={s.laneFill}
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: false, amount: 0.8 }}
                    transition={{ duration, ease: "linear" }}
                />
                {[0, 1, 2, 3].map((i) => (
                    <span key={i} className={s.laneTick} style={{ left: `${(i / 3) * 100}%` }} />
                ))}
            </span>
        </div>
    );
}

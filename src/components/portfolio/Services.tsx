"use client";

import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { useState } from "react";
import { CAPABILITIES, FLOW, type Discipline } from "./data";
import { Icon } from "./Icons";
import s from "./portfolio.module.css";

const EASE = [0.22, 1, 0.36, 1] as const;

const TABS: { value: Discipline; label: string }[] = [
    { value: "desarrollo", label: "Desarrollo" },
    { value: "marketing", label: "Marketing" },
];

export default function Services() {
    const [tab, setTab] = useState<Discipline>("desarrollo");

    return (
        <section id="servicios" className={`${s.section} ${s.sectionDark} ${s.services}`} aria-labelledby="servicios-title">
            <div className={s.servicesGlow} aria-hidden="true" />
            <div className={s.wrap}>
                <div className={s.sectionHead}>
                    <h2 id="servicios-title" className={s.sectionTitle}>
                        Dos oficios, un mismo sistema
                    </h2>
                    <p className={s.sectionLede}>
                        Una agencia te vende visibilidad. Nosotros conectamos lo que atrae clientes con lo que los
                        atiende, y lo operamos contigo.
                    </p>
                </div>

                <SystemFlow />

                <div className={s.servicesBar}>
                    <div role="tablist" aria-label="Tipo de servicio" className={`${s.segmented} ${s.segmentedDark}`}>
                        <LayoutGroup id="services-tabs">
                            {TABS.map((t) => (
                                <button
                                    key={t.value}
                                    type="button"
                                    role="tab"
                                    id={`tab-${t.value}`}
                                    aria-selected={tab === t.value}
                                    aria-controls="servicios-panel"
                                    className={s.segment}
                                    onClick={() => setTab(t.value)}
                                >
                                    {tab === t.value && (
                                        <motion.span
                                            layoutId="services-thumb"
                                            className={s.segmentThumb}
                                            transition={{ duration: 0.3, ease: EASE }}
                                        />
                                    )}
                                    {t.label}
                                </button>
                            ))}
                        </LayoutGroup>
                    </div>
                    <p className={s.servicesIntro}>{CAPABILITIES[tab].intro}</p>
                </div>

                <div id="servicios-panel" role="tabpanel" aria-labelledby={`tab-${tab}`}>
                    <AnimatePresence mode="wait">
                        <motion.ul
                            key={tab}
                            className={s.capCards}
                            initial="hidden"
                            animate="show"
                            exit="hidden"
                            variants={{ show: { transition: { staggerChildren: 0.05 } } }}
                        >
                            {CAPABILITIES[tab].items.map((item) => (
                                <motion.li
                                    key={item.title}
                                    className={`${s.capCard} ${tab === "marketing" ? s.capCardMarketing : ""}`}
                                    variants={{
                                        hidden: { opacity: 0, y: 14 },
                                        show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: EASE } },
                                    }}
                                >
                                    <span className={s.capIcon}>
                                        <Icon name={item.icon} />
                                    </span>
                                    <h3 className={s.capCardTitle}>{item.title}</h3>
                                    <p className={s.capCardDetail}>{item.detail}</p>
                                    <ul className={s.capChips} aria-label="Clientes">
                                        {item.clients.map((c) => (
                                            <li key={c}>{c}</li>
                                        ))}
                                    </ul>
                                </motion.li>
                            ))}
                        </motion.ul>
                    </AnimatePresence>
                </div>
            </div>
        </section>
    );
}

/** A client's system end to end: a pulse travels from strategy to report. */
function SystemFlow() {
    return (
        <figure className={s.flow}>
            <div className={s.flowTrack}>
                <span className={s.flowLine} aria-hidden="true" />
                <span className={s.flowPulse} aria-hidden="true" />
                <ol className={s.flowNodes}>
                    {FLOW.map((node, i) => (
                        <motion.li
                            key={node.label}
                            className={`${s.flowNode} ${node.discipline === "marketing" ? s.flowMarketing : s.flowDev}`}
                            initial={{ opacity: 0, y: 10 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.6 }}
                            transition={{ duration: 0.5, ease: EASE, delay: i * 0.07 }}
                        >
                            <span className={s.flowDot} aria-hidden="true" />
                            {node.label}
                        </motion.li>
                    ))}
                </ol>
            </div>
            <figcaption className={s.flowCaption}>
                <span className={s.legendMarketing}>Marketing</span>
                <span className={s.legendDev}>Desarrollo</span>
                <span>Un mismo equipo, apoyado en IA, opera todo el recorrido: de la primera pieza al informe del mes.</span>
            </figcaption>
        </figure>
    );
}

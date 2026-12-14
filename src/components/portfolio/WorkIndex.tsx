"use client";

import Image from "next/image";
import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { useId, useMemo, useState } from "react";
import { CLIENTS, DISCIPLINE_LABEL, type Client, type Discipline } from "./data";
import s from "./portfolio.module.css";

type Filter = "todo" | Discipline;

const FILTERS: { value: Filter; label: string }[] = [
    { value: "todo", label: "Todo" },
    { value: "desarrollo", label: "Desarrollo" },
    { value: "marketing", label: "Marketing" },
];

const EASE = [0.22, 1, 0.36, 1] as const;

export default function WorkIndex() {
    const [filter, setFilter] = useState<Filter>("todo");
    const [open, setOpen] = useState<string | null>(CLIENTS[0].slug);

    const visible = useMemo(
        () => (filter === "todo" ? CLIENTS : CLIENTS.filter((c) => c.disciplines.includes(filter))),
        [filter],
    );

    const countFor = (f: Filter) =>
        f === "todo" ? CLIENTS.length : CLIENTS.filter((c) => c.disciplines.includes(f)).length;

    return (
        <section id="trabajo" className={s.section} aria-labelledby="trabajo-title">
            <div className={s.wrap}>
                <div className={s.sectionHead}>
                    <div>
                        <h2 id="trabajo-title" className={s.sectionTitle}>
                            Lo que hemos construido
                        </h2>
                    </div>
                    <div role="group" aria-label="Filtrar clientes por tipo de trabajo" className={s.segmented}>
                        <LayoutGroup id="work-filter">
                            {FILTERS.map((f) => (
                                <button
                                    key={f.value}
                                    type="button"
                                    className={s.segment}
                                    aria-pressed={filter === f.value}
                                    onClick={() => setFilter(f.value)}
                                >
                                    {filter === f.value && (
                                        <motion.span
                                            layoutId="segment-thumb"
                                            className={s.segmentThumb}
                                            transition={{ duration: 0.3, ease: EASE }}
                                        />
                                    )}
                                    {f.label}
                                    <span className={s.segmentCount}>{countFor(f.value)}</span>
                                </button>
                            ))}
                        </LayoutGroup>
                    </div>
                </div>

                <motion.ul className={s.index} layout>
                    <AnimatePresence initial={false} mode="popLayout">
                        {visible.map((client) => (
                            <WorkRow
                                key={client.slug}
                                client={client}
                                isOpen={open === client.slug}
                                onToggle={() => setOpen(open === client.slug ? null : client.slug)}
                            />
                        ))}
                    </AnimatePresence>
                </motion.ul>
            </div>
        </section>
    );
}

function WorkRow({ client, isOpen, onToggle }: { client: Client; isOpen: boolean; onToggle: () => void }) {
    const panelId = useId();

    return (
        <motion.li
            layout
            className={s.row}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: EASE }}
        >
            <h3 style={{ all: "unset", display: "block" }}>
                <button
                    type="button"
                    className={s.rowButton}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={onToggle}
                >
                    <span className={s.rowName}>{client.name}</span>
                    <span className={s.rowMeta}>
                        <span>{client.sector}</span>
                        <span className={s.tags}>
                            {client.disciplines.map((d) => (
                                <span key={d} className={s.tag}>
                                    {DISCIPLINE_LABEL[d]}
                                </span>
                            ))}
                        </span>
                    </span>
                    <span className={s.toggle} aria-hidden="true">
                        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                            <path d="M7 1v12M1 7h12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                        </svg>
                    </span>
                </button>
            </h3>

            <AnimatePresence initial={false}>
                {isOpen && (
                    <motion.div
                        id={panelId}
                        role="region"
                        aria-label={`Trabajo con ${client.name}`}
                        className={s.panel}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.4, ease: EASE }}
                    >
                        <div className={s.panelInner}>
                            <p className={s.panelSummary}>{client.summary}</p>
                            <div>
                                <p className={s.builtLabel}>Qué hicimos</p>
                                <ul className={s.builtList}>
                                    {client.built.map((item) => (
                                        <li key={item}>{item}</li>
                                    ))}
                                </ul>
                            </div>
                            <ClientMark client={client} />
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.li>
    );
}

function ClientMark({ client }: { client: Client }) {
    if (client.logo) {
        return (
            <div className={`${s.logoTile} ${client.logo.surface === "dark" ? s.logoTileDark : ""}`}>
                <Image
                    src={client.logo.src}
                    alt={`Logo de ${client.name}`}
                    width={client.logo.width}
                    height={client.logo.height}
                    sizes="(max-width: 900px) 60vw, 280px"
                />
            </div>
        );
    }
    if (client.slug === "asygnuz") {
        return (
            <div className={s.logoTile}>
                <Image src="/logos/AsygnuzLogo1-010.png" alt="Logo de Asygnuz" width={2487} height={839} sizes="280px" />
            </div>
        );
    }
    return (
        <div className={s.logoTile} aria-hidden="true">
            <span className={s.wordmarkTile}>{client.name}</span>
        </div>
    );
}

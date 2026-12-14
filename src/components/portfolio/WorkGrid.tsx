"use client";

import Image from "next/image";
import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { useMemo, useState } from "react";
import { CLIENTS, DISCIPLINE_LABEL, type Client, type Discipline } from "./data";
import s from "./portfolio.module.css";

type Filter = "todo" | Discipline;

const FILTERS: { value: Filter; label: string }[] = [
    { value: "todo", label: "Todo" },
    { value: "desarrollo", label: "Desarrollo" },
    { value: "marketing", label: "Marketing" },
];

/** Bento spans (out of 12 columns) for the full list; filtered views use an even grid. */
const BENTO: Record<string, { span: number; wide?: boolean }> = {
    "claudia-uribe": { span: 7 },
    lumia: { span: 5 },
    "one-star": { span: 4 },
    "cafe-quindio": { span: 4 },
    eficacia: { span: 4 },
    asygnuz: { span: 12, wide: true },
};

const EASE = [0.22, 1, 0.36, 1] as const;

export default function WorkGrid() {
    const [filter, setFilter] = useState<Filter>("todo");

    const visible = useMemo(
        () => (filter === "todo" ? CLIENTS : CLIENTS.filter((c) => c.disciplines.includes(filter))),
        [filter],
    );

    const countFor = (f: Filter) =>
        f === "todo" ? CLIENTS.length : CLIENTS.filter((c) => c.disciplines.includes(f)).length;

    return (
        <section id="trabajo" className={`${s.section} ${s.sectionMist}`} aria-labelledby="trabajo-title">
            <div className={s.wrap}>
                <div className={s.sectionHead}>
                    <div>
                        <h2 id="trabajo-title" className={s.sectionTitle}>
                            Lo que hemos construido
                        </h2>
                        <p className={s.sectionLede} style={{ marginTop: 16 }}>
                            Seis marcas. En cada una, software, marketing o las dos cosas, hechas por el mismo equipo.
                        </p>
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

                <motion.ul className={s.bento} layout>
                    <AnimatePresence initial={false} mode="popLayout">
                        {visible.map((client, i) => {
                            const layout = filter === "todo" ? BENTO[client.slug] : { span: 4 };
                            return (
                                <WorkCard
                                    key={client.slug}
                                    client={client}
                                    index={i}
                                    span={layout.span}
                                    wide={Boolean(layout.wide)}
                                />
                            );
                        })}
                    </AnimatePresence>
                </motion.ul>
            </div>
        </section>
    );
}

function WorkCard({ client, index, span, wide }: { client: Client; index: number; span: number; wide: boolean }) {
    return (
        <motion.li
            layout
            className={`${s.card} ${wide ? s.cardWide : ""}`}
            style={{ "--span": span, "--accent": client.accent } as React.CSSProperties}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.6, ease: EASE, delay: (index % 3) * 0.08 }}
        >
            <article aria-labelledby={`card-${client.slug}`} className={s.cardInner}>
                <div className={s.cardBrand}>
                    <span className={s.cardCount}>
                        {client.built.length} {client.built.length === 1 ? "entrega" : "entregas"}
                    </span>
                    <BrandMark client={client} />
                </div>
                <div className={s.cardBody}>
                    <div className={s.cardHead}>
                        <h3 id={`card-${client.slug}`} className={s.cardName}>
                            {client.name}
                        </h3>
                        <p className={s.cardSector}>{client.sector}</p>
                    </div>
                    <div className={s.tags}>
                        {client.disciplines.map((d) => (
                            <span key={d} className={`${s.tag} ${d === "marketing" ? s.tagMarketing : s.tagDev}`}>
                                {DISCIPLINE_LABEL[d]}
                            </span>
                        ))}
                    </div>
                    <p className={s.cardSummary}>{client.summary}</p>
                    <ul className={s.builtList}>
                        {client.built.map((item) => (
                            <li key={item}>{item}</li>
                        ))}
                    </ul>
                </div>
            </article>
        </motion.li>
    );
}

function BrandMark({ client }: { client: Client }) {
    if (!client.logo) {
        return (
            <span className={s.brandWordmark} aria-hidden="true">
                {client.name}
            </span>
        );
    }
    return (
        <Image
            src={client.logo.src}
            alt={`Logo de ${client.name}`}
            width={client.logo.width}
            height={client.logo.height}
            className={s.brandLogo}
            sizes="(max-width: 640px) 60vw, 320px"
        />
    );
}

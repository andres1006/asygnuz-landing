"use client";

import Image from "next/image";
import { motion, MotionConfig, useScroll, useTransform } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import { useLeadModal } from "@/context/LeadModalContext";
import Intro from "./Intro";
import LogoTicker from "./LogoTicker";
import WorkGrid from "./WorkGrid";
import { CAPABILITIES, PROCESS, TEAM, type Discipline } from "./data";
import s from "./portfolio.module.css";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function PortfolioLanding() {
    const [ready, setReady] = useState(false);
    const [heroInView, setHeroInView] = useState(true);
    const finishIntro = useCallback(() => setReady(true), []);

    return (
        <MotionConfig reducedMotion="user">
            <div className={s.page}>
                <Intro onDone={finishIntro} />
                <a href="#contenido" className={s.skip}>
                    Saltar al contenido
                </a>
                <SiteNav onDark={heroInView} ready={ready} />
                <main id="contenido">
                    <Hero ready={ready} onVisibilityChange={setHeroInView} />
                    <LogoTicker />
                    <WorkGrid />
                    <Capabilities />
                    <Process />
                    <Team />
                    <Fit />
                    <Closing />
                </main>
                <Footer />
            </div>
        </MotionConfig>
    );
}

function SiteNav({ onDark, ready }: { onDark: boolean; ready: boolean }) {
    const { openModal } = useLeadModal();

    return (
        <motion.header
            className={`${s.nav} ${onDark ? s.navDark : s.navLight}`}
            initial={{ opacity: 0, y: -12 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: -12 }}
            transition={{ duration: 0.6, ease: EASE, delay: 0.15 }}
        >
            <nav className={`${s.wrap} ${s.navInner}`} aria-label="Principal">
                <a href="#contenido" aria-label="Asygnuz, inicio">
                    <Image
                        src="/logos/AsygnuzLogo1-010.png"
                        alt="Asygnuz"
                        width={112}
                        height={38}
                        priority
                        className={onDark ? s.logoWhite : undefined}
                    />
                </a>
                <ul className={s.navLinks}>
                    <li>
                        <a href="#trabajo">Trabajo</a>
                    </li>
                    <li>
                        <a href="#servicios">Servicios</a>
                    </li>
                    <li>
                        <a href="#equipo">Equipo</a>
                    </li>
                    <li>
                        <button
                            type="button"
                            className={`${s.btnPrimary} ${s.navCta} ${onDark ? s.btnInverse : ""}`}
                            onClick={openModal}
                        >
                            Agenda un diagnóstico
                        </button>
                    </li>
                </ul>
            </nav>
        </motion.header>
    );
}

function Hero({ ready, onVisibilityChange }: { ready: boolean; onVisibilityChange: (v: boolean) => void }) {
    const { openModal } = useLeadModal();
    const ref = useRef<HTMLElement>(null);
    const lines = ["Software y marketing,", "construidos en", "la misma casa."];

    const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
    const markY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
    const textY = useTransform(scrollYProgress, [0, 1], ["0%", "-12%"]);

    // Nav switches to its light style once the dark hero has scrolled away.
    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        const io = new IntersectionObserver(([entry]) => onVisibilityChange(entry.isIntersecting), {
            rootMargin: "-64px 0px 0px 0px",
        });
        io.observe(el);
        return () => io.disconnect();
    }, [onVisibilityChange]);

    // Soft light that follows the pointer across the hero.
    const onPointerMove = (e: React.PointerEvent<HTMLElement>) => {
        const r = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
        e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
    };

    return (
        <section ref={ref} className={s.hero} aria-labelledby="hero-title" onPointerMove={onPointerMove}>
            <div className={s.heroGlow} aria-hidden="true" />
            <motion.div className={s.heroMarkWrap} style={{ y: markY }} aria-hidden="true">
                <motion.div
                    className={s.heroMark}
                    initial={{ opacity: 0, scale: 1.25 }}
                    animate={ready ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 1.25 }}
                    transition={{ duration: 1.4, ease: EASE }}
                />
            </motion.div>

            <motion.div className={`${s.wrap} ${s.heroContent}`} style={{ y: textY }}>
                <h1 id="hero-title" className={s.heroTitle}>
                    {lines.map((line, i) => (
                        <span key={line} className={s.heroLineMask}>
                            <motion.span
                                initial={{ y: "105%" }}
                                animate={ready ? { y: "0%" } : { y: "105%" }}
                                transition={{ duration: 0.9, delay: 0.25 + i * 0.1, ease: EASE }}
                            >
                                {line}
                            </motion.span>
                        </span>
                    ))}
                </h1>

                <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
                    transition={{ duration: 0.8, delay: 0.7, ease: EASE }}
                >
                    <p className={s.heroLede}>
                        Somos Asygnuz. Construimos apps, tiendas y sistemas de gestión, y los llenamos de clientes con
                        contenido y pauta. Un solo equipo responde por las dos cosas.
                    </p>
                    <div className={s.heroActions}>
                        <button type="button" className={`${s.btnPrimary} ${s.btnInverse}`} onClick={openModal}>
                            Agenda un diagnóstico
                        </button>
                        <a href="#trabajo" className={`${s.btnQuiet} ${s.btnQuietDark}`}>
                            Ver el trabajo
                        </a>
                    </div>
                </motion.div>
            </motion.div>
        </section>
    );
}

function Capabilities() {
    const columns: { key: Discipline; title: string }[] = [
        { key: "desarrollo", title: "Desarrollo" },
        { key: "marketing", title: "Marketing" },
    ];

    return (
        <section id="servicios" className={`${s.section} ${s.sectionDark}`} aria-labelledby="servicios-title">
            <div className={s.wrap}>
                <div className={s.sectionHead}>
                    <h2 id="servicios-title" className={s.sectionTitle}>
                        Dos oficios, un mismo equipo
                    </h2>
                    <p className={s.sectionLede}>
                        Una agencia te vende visibilidad. Nosotros te instalamos el sistema que convierte esa visibilidad
                        en ventas, y lo operamos contigo.
                    </p>
                </div>

                <div className={s.capGrid}>
                    {columns.map(({ key, title }, col) => (
                        <motion.div
                            key={key}
                            className={s.capColumn}
                            initial={{ opacity: 0, y: 24 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.25 }}
                            transition={{ duration: 0.7, ease: EASE, delay: col * 0.12 }}
                        >
                            <h3>{title}</h3>
                            <p className={s.capIntro}>{CAPABILITIES[key].intro}</p>
                            <ul className={s.capList}>
                                {CAPABILITIES[key].items.map((item) => (
                                    <li key={item.title} className={s.capItem}>
                                        <span className={s.capTitle}>{item.title}</span>
                                        <span className={s.capDetail}>{item.detail}</span>
                                        <p className={s.capClients}>Para {joinNames(item.clients)}</p>
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}

function Process() {
    return (
        <section className={s.section} aria-labelledby="proceso-title">
            <div className={s.wrap}>
                <div className={s.sectionHead}>
                    <h2 id="proceso-title" className={s.sectionTitle}>
                        Cómo trabajamos
                    </h2>
                    <p className={s.sectionLede}>
                        Cuatro etapas. Sabes en cuál vamos, qué recibes al cerrarla y cuánto cuesta.
                    </p>
                </div>
                <ol className={s.steps}>
                    {PROCESS.map((step, i) => (
                        <motion.li
                            key={step.title}
                            className={s.step}
                            initial={{ opacity: 0, y: 16 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.4 }}
                            transition={{ duration: 0.6, ease: EASE, delay: i * 0.12 }}
                        >
                            <motion.span
                                className={s.stepLine}
                                aria-hidden="true"
                                initial={{ scaleX: 0 }}
                                whileInView={{ scaleX: 1 }}
                                viewport={{ once: true, amount: 0.4 }}
                                transition={{ duration: 0.8, ease: EASE, delay: 0.15 + i * 0.12 }}
                            />
                            <h3>{step.title}</h3>
                            <p>{step.detail}</p>
                        </motion.li>
                    ))}
                </ol>
            </div>
        </section>
    );
}

function Team() {
    return (
        <section id="equipo" className={`${s.section} ${s.sectionMist}`} aria-labelledby="equipo-title">
            <div className={s.wrap}>
                <div className={s.sectionHead}>
                    <h2 id="equipo-title" className={s.sectionTitle}>
                        Quiénes lo hacen
                    </h2>
                    <p className={s.sectionLede}>
                        Ingeniería, diseño, pauta y video bajo el mismo techo. Hablas con quien construye, no con un
                        intermediario.
                    </p>
                </div>
                <ul className={s.team}>
                    {TEAM.map((person, i) => (
                        <motion.li
                            key={person.name}
                            className={s.person}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.3 }}
                            transition={{ duration: 0.6, ease: EASE, delay: i * 0.06 }}
                        >
                            <div className={s.portrait}>
                                <Image
                                    src={person.image}
                                    alt={person.name}
                                    fill
                                    sizes="(max-width: 520px) 45vw, (max-width: 980px) 30vw, 180px"
                                />
                            </div>
                            <div>
                                <p className={s.personName}>{person.name}</p>
                                <p className={s.personRole}>{person.role}</p>
                            </div>
                        </motion.li>
                    ))}
                </ul>
            </div>
        </section>
    );
}

function Fit() {
    return (
        <section className={s.section} aria-labelledby="fit-title">
            <div className={s.wrap}>
                <div className={s.sectionHead}>
                    <h2 id="fit-title" className={s.sectionTitle}>
                        Con quién trabajamos mejor
                    </h2>
                </div>
                <div className={s.fitGrid}>
                    <div className={`${s.fitCard} ${s.fitCardStrong}`}>
                        <h3>Encajamos si</h3>
                        <ul className={s.fitList}>
                            <li>Tu negocio ya vende y quieres que venda de forma ordenada y medible.</li>
                            <li>Necesitas software propio y también clientes que lo usen.</li>
                            <li>Prefieres un equipo que responda por el resultado completo.</li>
                        </ul>
                    </div>
                    <div className={s.fitCard}>
                        <h3>No encajamos si</h3>
                        <ul className={s.fitList}>
                            <li>Solo buscas a alguien que publique en redes.</li>
                            <li>Tu producto todavía es una idea sin validar.</li>
                            <li>Quieres una plantilla barata en lugar de un activo propio.</li>
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
}

function Closing() {
    const { openModal } = useLeadModal();
    return (
        <section className={s.closing} aria-labelledby="cierre-title">
            <div className={s.closingMark} aria-hidden="true" />
            <div className={s.wrap}>
                <h2 id="cierre-title">Cuéntanos qué estás construyendo.</h2>
                <p>
                    En el diagnóstico revisamos tu operación, tu tecnología, tu marketing y tus datos, y te decimos por
                    dónde empezar. Toma menos de dos minutos aplicar.
                </p>
                <div className={s.heroActions}>
                    <button type="button" className={`${s.btnPrimary} ${s.btnInverse}`} onClick={openModal}>
                        Agenda un diagnóstico
                    </button>
                </div>
            </div>
        </section>
    );
}

function Footer() {
    return (
        <footer className={s.footer}>
            <div className={`${s.wrap} ${s.footerInner}`}>
                <Image
                    src="/logos/AsygnuzLogo1-010.png"
                    alt="Asygnuz Ingeniería"
                    width={104}
                    height={35}
                    className={s.logoWhite}
                />
                <p>© {new Date().getFullYear()} Asygnuz Ingeniería</p>
            </div>
        </footer>
    );
}

function joinNames(names: string[]) {
    if (names.length < 2) return names[0] ?? "";
    return `${names.slice(0, -1).join(", ")} y ${names[names.length - 1]}`;
}

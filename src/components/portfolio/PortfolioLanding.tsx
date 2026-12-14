"use client";

import Image from "next/image";
import { motion, MotionConfig } from "framer-motion";
import { useEffect, useState } from "react";
import { useLeadModal } from "@/context/LeadModalContext";
import WorkIndex from "./WorkIndex";
import { CAPABILITIES, CLIENTS, PROCESS, TEAM, type Discipline } from "./data";
import s from "./portfolio.module.css";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function PortfolioLanding() {
    return (
        <MotionConfig reducedMotion="user">
            <div className={s.page}>
                <a href="#contenido" className={s.skip}>
                    Saltar al contenido
                </a>
                <SiteNav />
                <main id="contenido">
                    <Hero />
                    <WorkIndex />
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

function SiteNav() {
    const { openModal } = useLeadModal();
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 8);
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    return (
        <header className={`${s.nav} ${scrolled ? s.navScrolled : ""}`}>
            <nav className={`${s.wrap} ${s.navInner}`} aria-label="Principal">
                <a href="#contenido" aria-label="Asygnuz, inicio">
                    <Image src="/logos/AsygnuzLogo1-010.png" alt="Asygnuz" width={112} height={38} priority />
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
                        <button type="button" className={`${s.btnPrimary} ${s.navCta}`} onClick={openModal}>
                            Agenda un diagnóstico
                        </button>
                    </li>
                </ul>
            </nav>
        </header>
    );
}

function Hero() {
    const { openModal } = useLeadModal();
    const lines = ["Software y marketing,", "construidos en", "la misma casa."];

    return (
        <section className={s.hero} aria-labelledby="hero-title">
            <div className={s.wrap}>
                <h1 id="hero-title" className={s.heroTitle}>
                    {lines.map((line, i) => (
                        <motion.span
                            key={line}
                            initial={{ opacity: 0, y: 28 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.9, delay: 0.08 + i * 0.1, ease: EASE }}
                        >
                            {line}
                        </motion.span>
                    ))}
                </h1>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.5, ease: EASE }}
                >
                    <p className={s.heroLede}>
                        Somos Asygnuz. Construimos apps, tiendas y sistemas de gestión, y los llenamos de clientes con
                        contenido y pauta. Un solo equipo responde por las dos cosas.
                    </p>
                    <div className={s.heroActions}>
                        <button type="button" className={s.btnPrimary} onClick={openModal}>
                            Agenda un diagnóstico
                        </button>
                        <a href="#trabajo" className={s.btnQuiet}>
                            Ver el trabajo
                        </a>
                    </div>

                    <div className={s.roster}>
                        <p className={s.rosterLabel}>Clientes</p>
                        <ul className={s.rosterList}>
                            {CLIENTS.filter((c) => c.slug !== "asygnuz").map((c) => (
                                <li key={c.slug}>{c.name}</li>
                            ))}
                        </ul>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}

function Capabilities() {
    const columns: { key: Discipline; title: string }[] = [
        { key: "desarrollo", title: "Desarrollo" },
        { key: "marketing", title: "Marketing" },
    ];

    return (
        <section id="servicios" className={`${s.section} ${s.sectionAlt}`} aria-labelledby="servicios-title">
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
                    {columns.map(({ key, title }) => (
                        <div key={key} className={s.capColumn}>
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
                        </div>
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
                    {PROCESS.map((step) => (
                        <li key={step.title} className={s.step}>
                            <h3>{step.title}</h3>
                            <p>{step.detail}</p>
                        </li>
                    ))}
                </ol>
            </div>
        </section>
    );
}

function Team() {
    return (
        <section id="equipo" className={`${s.section} ${s.sectionAlt}`} aria-labelledby="equipo-title">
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
                    {TEAM.map((person) => (
                        <li key={person.name} className={s.person}>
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
                        </li>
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
                    className={s.footerLogo}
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

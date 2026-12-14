import Image from "next/image";
import { CLIENTS, type Client } from "./data";
import s from "./portfolio.module.css";

const TICKER_CLIENTS = CLIENTS.filter((c) => c.slug !== "asygnuz");

/** Infinite, hover-pausable strip of client logos. Each logo sits on its own brand surface. */
export default function LogoTicker() {
    return (
        <section className={s.ticker} aria-label="Clientes">
            <div className={s.tickerViewport}>
                <ul className={s.tickerTrack}>
                    {TICKER_CLIENTS.map((c) => (
                        <TickerTile key={c.slug} client={c} />
                    ))}
                    {/* Second copy makes the loop seamless; it is hidden from assistive tech. */}
                    {TICKER_CLIENTS.map((c) => (
                        <TickerTile key={`${c.slug}-dup`} client={c} hidden />
                    ))}
                </ul>
            </div>
        </section>
    );
}

function TickerTile({ client, hidden = false }: { client: Client; hidden?: boolean }) {
    return (
        <li className={s.tickerTile} style={{ background: client.tint }} aria-hidden={hidden || undefined}>
            {client.logo ? (
                <Image
                    src={client.logo.src}
                    alt={hidden ? "" : client.name}
                    width={client.logo.width}
                    height={client.logo.height}
                    className={s.tickerLogo}
                    sizes="180px"
                />
            ) : (
                <span className={s.tickerWordmark}>{client.name}</span>
            )}
        </li>
    );
}

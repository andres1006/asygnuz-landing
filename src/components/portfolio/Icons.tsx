import type { CapabilityIcon } from "./data";

const PATHS: Record<CapabilityIcon, React.ReactNode> = {
    app: (
        <>
            <rect x="6" y="2.5" width="12" height="19" rx="2.5" />
            <path d="M10.5 18.5h3" />
        </>
    ),
    pos: (
        <>
            <rect x="3" y="4" width="18" height="11" rx="2" />
            <path d="M7 19h10M12 15v4M7 8h6M7 11h3" />
        </>
    ),
    store: (
        <>
            <path d="M4 9.5 5.5 4h13L20 9.5" />
            <path d="M4 9.5a2.7 2.7 0 0 0 5.3 0 2.7 2.7 0 0 0 5.4 0 2.7 2.7 0 0 0 5.3 0" />
            <path d="M5.5 12v8h13v-8M10 20v-4.5h4V20" />
        </>
    ),
    system: (
        <>
            <rect x="3" y="3" width="7.5" height="7.5" rx="1.5" />
            <rect x="13.5" y="3" width="7.5" height="7.5" rx="1.5" />
            <rect x="3" y="13.5" width="7.5" height="7.5" rx="1.5" />
            <rect x="13.5" y="13.5" width="7.5" height="7.5" rx="1.5" />
        </>
    ),
    automation: (
        <>
            <circle cx="6" cy="6" r="2.5" />
            <circle cx="18" cy="12" r="2.5" />
            <circle cx="6" cy="18" r="2.5" />
            <path d="M8.5 6h3a3 3 0 0 1 3 3v.5M8.5 18h3a3 3 0 0 0 3-3v-.5M15.5 12h-1" />
        </>
    ),
    strategy: (
        <>
            <circle cx="12" cy="12" r="8.5" />
            <circle cx="12" cy="12" r="4.5" />
            <circle cx="12" cy="12" r="0.8" fill="currentColor" />
        </>
    ),
    camera: (
        <>
            <rect x="2.5" y="6" width="13.5" height="12" rx="2" />
            <path d="m16 10.5 5.5-3v9l-5.5-3" />
        </>
    ),
    ai: (
        <>
            <path d="M12 3v3M12 18v3M3 12h3M18 12h3" />
            <path d="M12 7.5 13.4 10.6 16.5 12l-3.1 1.4L12 16.5l-1.4-3.1L7.5 12l3.1-1.4Z" />
        </>
    ),
    ads: (
        <>
            <path d="M4 10v4a1 1 0 0 0 1 1h2l6 4V5L7 9H5a1 1 0 0 0-1 1Z" />
            <path d="M17 9a4 4 0 0 1 0 6" />
        </>
    ),
    report: (
        <>
            <path d="M4 20V4M4 20h16" />
            <path d="M8 16v-4M12 16V8M16 16v-6" />
        </>
    ),
};

export function Icon({ name, size = 22 }: { name: CapabilityIcon; size?: number }) {
    return (
        <svg
            width={size}
            height={size}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
        >
            {PATHS[name]}
        </svg>
    );
}

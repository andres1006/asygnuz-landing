export type Discipline = "desarrollo" | "marketing";

export type ClientLogo = {
    src: string;
    width: number;
    height: number;
    /** Lumia's gold logo only reads on a dark surface; the brand rule is never to recolor it. */
    surface: "light" | "dark";
};

export type Client = {
    slug: string;
    /** Background of the card's brand panel, chosen so each logo keeps its original colors. */
    tint: string;
    name: string;
    sector: string;
    disciplines: Discipline[];
    summary: string;
    built: string[];
    logo?: ClientLogo;
};

export const DISCIPLINE_LABEL: Record<Discipline, string> = {
    desarrollo: "Desarrollo",
    marketing: "Marketing",
};

export const CLIENTS: Client[] = [
    {
        slug: "claudia-uribe",
        tint: "#ffffff",
        name: "Claudia Uribe",
        sector: "Educación financiera",
        disciplines: ["desarrollo", "marketing"],
        summary:
            "Una marca personal de finanzas que necesitaba vender más y también ordenar la operación por dentro. Construimos las herramientas del equipo y el embudo que las alimenta.",
        built: [
            "App de comisiones para el equipo comercial",
            "App de seguimiento financiero",
            "Landing de captación con automatizaciones de seguimiento",
            "Estrategia y pauta de marketing digital, medida con UTM",
        ],
        logo: { src: "/clientes/claudia-uribe.png", width: 566, height: 96, surface: "light" },
    },
    {
        slug: "lumia",
        tint: "#ffffff",
        name: "Lumia Odontología",
        sector: "Salud dental",
        disciplines: ["desarrollo", "marketing"],
        summary:
            "Una clínica de odontología especializada que necesitaba presencia digital y contenido constante. Hicimos el sitio y una línea de producción que graba, edita y pauta cada mes.",
        built: [
            "Sitio web de la clínica",
            "Plan de contenido, guiones y grabación en la clínica",
            "Edición de video asistida con IA",
            "Campañas en Meta y Google, como Black Week",
            "Informe mensual de resultados",
        ],
        logo: { src: "/clientes/lumia.png", width: 819, height: 323, surface: "dark" },
    },
    {
        slug: "one-star",
        tint: "#ffffff",
        name: "One Star",
        sector: "Calzado y moda urbana",
        disciplines: ["desarrollo", "marketing"],
        summary:
            "Una tienda de calzado urbano que quería vender en línea y lanzar cada referencia con fuerza. Construimos la tienda virtual y producimos el video de cada lanzamiento.",
        built: [
            "Tienda virtual en tiendaonestar.com",
            "Reels de lanzamiento de producto",
            "Dirección de color y música por pieza",
        ],
        logo: { src: "/clientes/onestar.svg", width: 349, height: 256, surface: "light" },
    },
    {
        slug: "cafe-quindio",
        tint: "#ffffff",
        name: "Café Quindío",
        sector: "Café y consumo masivo",
        disciplines: ["desarrollo"],
        summary:
            "Una marca de café con tiendas propias y presencia en punto de venta. Construimos el software para vender en tienda y para saber qué pasa en cada ruta.",
        built: [
            "Sistema POS para las ventas en tienda",
            "App de seguimiento de mercaderistas en ruta",
        ],
        logo: { src: "/clientes/cafe-quindio.png", width: 558, height: 120, surface: "light" },
    },
    {
        slug: "eficacia",
        tint: "#ffffff",
        name: "Eficacia",
        sector: "Gestión empresarial",
        disciplines: ["desarrollo"],
        summary:
            "Una firma que lleva sistemas de gestión a otras empresas. Hicimos la consultoría de procesos y desarrollamos su plataforma de gestión integral.",
        built: [
            "Consultoría de procesos",
            "Desarrollo del SGI 4.0, su Sistema de Gestión Integral",
        ],
        logo: { src: "/clientes/eficacia.svg", width: 177, height: 44, surface: "light" },
    },
    {
        slug: "asygnuz",
        tint: "#ffffff",
        name: "Asygnuz",
        sector: "Nuestra propia casa",
        disciplines: ["desarrollo", "marketing"],
        summary:
            "Todo lo que ofrecemos lo usamos primero en casa. Así probamos las herramientas antes de llevarlas a un cliente.",
        built: [
            "Cotizador con propuestas interactivas para cada cliente",
            "Sistema de edición de video con IA",
            "Contenido de marca propio",
        ],
        logo: { src: "/logos/AsygnuzLogo1-010.png", width: 2487, height: 839, surface: "light" },
    },
];

export type Capability = { title: string; detail: string; clients: string[] };

export const CAPABILITIES: Record<Discipline, { intro: string; items: Capability[] }> = {
    desarrollo: {
        intro: "Software a la medida de cómo opera tu negocio, no al revés.",
        items: [
            {
                title: "Apps internas y de campo",
                detail: "Comisiones, finanzas, equipos en ruta.",
                clients: ["Claudia Uribe", "Café Quindío"],
            },
            {
                title: "Punto de venta",
                detail: "Ventas en tienda conectadas con el resto de la operación.",
                clients: ["Café Quindío"],
            },
            {
                title: "Tiendas virtuales y sitios web",
                detail: "Rápidos, medibles y fáciles de mantener.",
                clients: ["One Star", "Lumia Odontología"],
            },
            {
                title: "Sistemas de gestión",
                detail: "Procesos, calidad y documentación en una sola plataforma.",
                clients: ["Eficacia"],
            },
            {
                title: "Landings y automatizaciones",
                detail: "Cada lead recibe seguimiento sin que nadie lo persiga a mano.",
                clients: ["Claudia Uribe"],
            },
        ],
    },
    marketing: {
        intro: "Contenido y pauta que llenan esos sistemas de clientes.",
        items: [
            {
                title: "Estrategia y benchmarking",
                detail: "Qué hace tu mercado y dónde está tu espacio.",
                clients: ["Lumia Odontología", "Claudia Uribe"],
            },
            {
                title: "Producción de contenido",
                detail: "Guiones, grabación y fotografía.",
                clients: ["Lumia Odontología", "One Star"],
            },
            {
                title: "Edición de video con IA",
                detail: "Más piezas por jornada, con el mismo cuidado.",
                clients: ["Lumia Odontología", "One Star"],
            },
            {
                title: "Pauta en Meta y Google",
                detail: "Campañas con presupuesto, objetivo y lectura semanal.",
                clients: ["Lumia Odontología", "Claudia Uribe"],
            },
            {
                title: "Medición e informes",
                detail: "UTM, tableros e informe mensual en lenguaje claro.",
                clients: ["Claudia Uribe", "Lumia Odontología"],
            },
        ],
    },
};

export const PROCESS = [
    {
        title: "Diagnóstico",
        detail: "Revisamos tu operación, tu tecnología, tu marketing y tus datos. Casi siempre una de las cuatro está rota.",
    },
    {
        title: "Propuesta",
        detail: "Te enviamos una propuesta interactiva con alcance, tiempos e inversión. Sin letra pequeña.",
    },
    {
        title: "Construcción",
        detail: "Desarrollamos el software y la línea de contenido en ciclos cortos, con entregas que puedes revisar.",
    },
    {
        title: "Operación",
        detail: "Lo dejamos corriendo y lo medimos. Cada mes recibes un informe y una lista de ajustes.",
    },
];

export const TEAM = [
    { name: "Andrés Agudelo", role: "Producto, diseño y desarrollo", image: "/Andres.jpeg" },
    { name: "Juan Pablo Ríos", role: "Arquitectura y gobierno de proyectos", image: "/Pablo.jpeg" },
    { name: "Manuel Marín", role: "Pauta y copywriting", image: "/Manuel-Marin.jpeg" },
    { name: "Santiago Gallo", role: "Video y contenido", image: "/Santiago-Gallo.jpeg" },
    { name: "Dariana Pineda", role: "Comunidad y diseño", image: "/Dariana-Pineda.jpeg" },
    { name: "Ricardo Londoño", role: "Diseño y edición", image: "/Ricardo-londono.jpg" },
];

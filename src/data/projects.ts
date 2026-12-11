export interface Project {
  id: string;
  /** Tipo principal (define el color/etiqueta del tile) */
  type: ProjectType;
  /** Todos los tipos del proyecto, usado por los filtros. Debe incluir `type` */
  types?: ProjectType[];
  title: string;
  client: string;
  company?: string;
  ruc?: string;
  date: string;
  description: string;
  /** Texto largo solo para la página de detalle */
  detailDescription?: string;
  technologies: string[];
  images: string[];
  currentImageIndex?: number;
  liveUrl?: string;
  videoUrl?: string;
  /** Aparece en la sección de destacados de /projects/ */
  featured?: boolean;
  /** La primera captura es vertical (celular) y se trata como mockup */
  portrait?: boolean;
}

export type ProjectCategory = 'business' | 'personal' | 'university';

export type ProjectType = 'erp' | 'landing' | 'ecommerce' | 'app-mobile' | 'web';

export const TYPE_LABELS: Record<ProjectType, string> = {
  erp: 'ERP',
  landing: 'Landing',
  ecommerce: 'E-commerce',
  'app-mobile': 'App Mobile',
  web: 'Web',
};

export const CATEGORY_LABELS: Record<ProjectCategory, string> = {
  business: 'Empresarial',
  personal: 'Personal',
  university: 'Universitario',
};

export interface ProjectSection {
  category: ProjectCategory;
  label: string;
  icon: string;
  comment: string;
  projects: Project[];
}

export const PROJECT_SECTIONS: ProjectSection[] = [
  {
    category: 'business',
    label: 'Proyectos Empresariales',
    icon: 'pi pi-briefcase',
    comment: '// Solutions that transform ideas into code',
    projects: [
      {
        id: 'mkapu',
        type: 'erp',
        title: 'SG ERP',
        client: 'Solvegrades',
        ruc: '20613016946',
        date: 'Diciembre 2025 - Actual',
        description:
          'ERP SaaS single tenant para empresa importadora con operaciones en Lima. Cubre el ciclo completo de negocio: cotizaciones, ventas, cuentas por cobrar, logística y caja en tiempo real. Arquitectura de microservicios hexagonal con NestJS, comunicación en tiempo real vía WebSockets, generación de comprobantes PDF, envío automatizado por WhatsApp y correo, y control de caja con reportes térmicos.',
        detailDescription:
          'El SG ERP es un SaaS single tenant: una instancia dedicada que desarrollamos para Mkapu Import, una importadora con operaciones en Lima. Centraliza en una sola plataforma el ciclo completo del negocio: cotizaciones, ventas, cuentas por cobrar, inventario y almacenes, compras, logística y caja en tiempo real.\n\nCada venta genera su comprobante en PDF y se envía automáticamente por WhatsApp y correo; el sistema se integra con RENIEC para validar datos y con SUNAT para la facturación electrónica. El control de caja incluye reportes y tickets para impresoras térmicas.\n\nPor dentro, el backend está construido como microservicios con arquitectura hexagonal en NestJS, comunicación en tiempo real por WebSockets y MySQL como base de datos. El frontend es una aplicación Angular con PrimeNG, y todo el entorno se despliega con Docker.\n\nEl objetivo fue reemplazar hojas de cálculo y procesos manuales por una operación trazable, con permisos por usuario y reportes al día. El sistema sigue evolucionando con nuevos módulos y mejoras según la operación diaria.',
        technologies: [
          'Angular',
          'HTML',
          'CSS',
          'API Rest',
          'NestJs',
          'Primeng',
          'MySQL',
          'WebSockets',
          'Docker',
          'Email Api',
          'WhatsApp Api',
          'Reniec Api',
          'Sunat Api',
        ],
        images: [
          'https://res.cloudinary.com/dpnxbnqxu/image/upload/v1796705357/1_yhmapc.webp',
          'https://res.cloudinary.com/dpnxbnqxu/image/upload/v1796705361/2_espgpx.webp',
          'https://res.cloudinary.com/dpnxbnqxu/image/upload/v1796705364/3_iifry9.webp',
          'https://res.cloudinary.com/dpnxbnqxu/image/upload/v1796705377/4_pihrfi.webp',
          'https://res.cloudinary.com/dpnxbnqxu/image/upload/v1796705373/5_mfjy58.webp',
          'https://res.cloudinary.com/dpnxbnqxu/image/upload/v1796705381/6_mzfyte.webp',
          'https://res.cloudinary.com/dpnxbnqxu/image/upload/v1796705384/7_yqotnt.webp',
          'https://res.cloudinary.com/dpnxbnqxu/image/upload/v1796705387/8_blg8ux.webp',
          'https://res.cloudinary.com/dpnxbnqxu/image/upload/v1796705390/9_h45ghc.webp',
        ],
        currentImageIndex: 0,
        videoUrl: 'https://...',
        featured: true,
      },
      {
        id: 'vestizo',
        type: 'ecommerce',
        title: 'Vestizo Moda',
        client: 'SEGAL UP MODA S.A.C.',
        ruc: '20610150277',
        date: 'Julio - Septiembre 2026',
        description:
          'Sistema completo de e-commerce de moda femenina desarrollado con React y Next.js, con estilos en SCSS, imágenes optimizadas en Cloudinary y despliegue en Cloudflare. Incluye catálogo de prendas por colecciones, páginas de información, blog y preguntas frecuentes. El flujo de compra redirige directamente al WhatsApp del vendedor al seleccionar una prenda, con atención personalizada y envíos a todo el Perú. Acepta Visa, Yape y Plin.',
        detailDescription:
          'Vestizo Moda es la tienda online de moda femenina de SEGAL UP MODA. Reúne las colecciones de prendas, páginas de información, blog y preguntas frecuentes en una experiencia pensada primero para móvil, con imágenes optimizadas en Cloudinary y despliegue en Cloudflare.\n\nEl flujo de compra está simplificado: al seleccionar una prenda, la clienta es dirigida al WhatsApp del vendedor con el detalle del producto, lo que permite una atención personalizada y envíos a todo el Perú. El pago se coordina por Visa, Yape o Plin.\n\nEl frontend está construido con React y Next.js, con estilos en SCSS y componentes reutilizables. El reto fue mantener una estética editorial y ligera sin sacrificar velocidad: imágenes responsivas, carga diferida y una navegación clara entre colecciones.',
        technologies: ['Next.js', 'React', 'SCSS', 'Cloudinary', 'Cloudflare'],
        images: [
          'https://res.cloudinary.com/dpnxbnqxu/image/upload/v1794106036/1_ipneq3.png',
          'https://res.cloudinary.com/dpnxbnqxu/image/upload/v1794106036/2_idqln8.png',
          'https://res.cloudinary.com/dpnxbnqxu/image/upload/v1794106037/3_zldvj0.jpg',
          'https://res.cloudinary.com/dpnxbnqxu/image/upload/v1794106037/4_agrgrg.png',
          'https://res.cloudinary.com/dpnxbnqxu/image/upload/v1794106037/5_ueh3dn.png',
          'https://res.cloudinary.com/dpnxbnqxu/image/upload/v1794106038/6_a6w18o.png',
          'https://res.cloudinary.com/dpnxbnqxu/image/upload/v1794106038/7_finmyj.png',
          'https://res.cloudinary.com/dpnxbnqxu/image/upload/v1794106039/8_evffjb.png',
          'https://res.cloudinary.com/dpnxbnqxu/image/upload/v1794106039/9_wcsvw6.png',
          'https://res.cloudinary.com/dpnxbnqxu/image/upload/v1794106033/10_u0fpnh.jpg',
          'https://res.cloudinary.com/dpnxbnqxu/image/upload/v1794106034/11_ylnqgy.png',
          'https://res.cloudinary.com/dpnxbnqxu/image/upload/v1794106036/12_poogka.png',
          'https://res.cloudinary.com/dpnxbnqxu/image/upload/v1794106034/13_lc3yat.png',
          'https://res.cloudinary.com/dpnxbnqxu/image/upload/v1794106034/14_znepds.png',
          'https://res.cloudinary.com/dpnxbnqxu/image/upload/v1794106036/15_a7afep.png',
          'https://res.cloudinary.com/dpnxbnqxu/image/upload/v1794106034/16_mcetvw.jpg',
        ],
        currentImageIndex: 0,
        liveUrl: 'https://vestizomoda.com',
        featured: true,
      },
      {
        id: 'gasfiteria',
        type: 'ecommerce',
        title: 'Gasfitería en Línea',
        client: 'WHC',
        date: 'Abril - Mayo 2026',
        description:
          'E-commerce de fontanería en línea con catálogo de productos, categorías y canales de contacto para cotizaciones. Desarrollado con Angular y desplegado en Vercel.',
        detailDescription:
          'Gasfitería en Línea es el catálogo online de WHC para productos de fontanería. Organiza los artículos por categorías y presenta fichas con la información de cada producto, pensado para que el cliente encuentre lo que necesita y solicite una cotización.\n\nLa web incluye canales de contacto directo para consultas y cotizaciones, y un diseño responsive que funciona bien en móvil. Está desarrollada con Angular y TypeScript, con una estructura de componentes que facilita agregar productos y categorías.\n\nEl despliegue en Vercel permite entregas rápidas y actualizaciones continuas. El reto fue ordenar un catálogo amplio y técnico en una navegación simple, clara y fácil de recorrer.',
        technologies: ['Angular', 'TypeScript', 'HTML', 'CSS', 'Vercel'],
        images: [
          'https://res.cloudinary.com/dpnxbnqxu/image/upload/v1796705411/1_kl0zzx.png',
        ],
        currentImageIndex: 0,
        liveUrl: 'https://ecommerce-whc-frontend.vercel.app',
      },
      {
        id: 'sg-asthetix',
        type: 'landing',
        types: ['landing', 'web'],
        title: 'Zona Fade',
        client: 'SG Asthetix',
        date: 'Abril - Mayo 2026',
        description:
          'Sitio web de la barbería SG Asthetix (Zona Fade) desarrollado con Next.js y desplegado en Cloudflare. Presenta los servicios con precio y duración, reserva de turnos online, galería de cortes, equipo de barbers, locales con mapa, tienda de productos con carrito y un programa de fidelidad donde cada visita suma puntos canjeables por recompensas. Incluye contacto directo por WhatsApp y contenido multimedia gestionado en Cloudinary.',
        detailDescription:
          'Zona Fade es la web de la barbería SG Asthetix: una carta de presentación digital pensada para convertir visitas en reservas y clientes recurrentes. El sitio reúne los servicios con precio y duración, el equipo de barbers, la galería de cortes, los locales con mapa y el contacto directo por WhatsApp.\n\nLa reserva de turnos online es el eje del proyecto: el usuario elige servicio y barber, consulta disponibilidad y confirma en pocos pasos. A ello se suman una tienda de productos con carrito y un programa de fidelidad donde cada visita acumula puntos canjeables por recompensas, incentivando la recurrencia.\n\nLa interfaz está construida con Next.js, TypeScript y Tailwind CSS, desplegada en Cloudflare para lograr cargas rápidas en móvil. Todo el contenido multimedia (fotos de cortes, locales y productos) se gestiona desde Cloudinary, con optimización automática de formatos y tamaños.\n\nEl reto principal fue mantener una estética urbana y cuidada sin sacrificar rendimiento: imágenes optimizadas, componentes reutilizables y una navegación mobile-first, además de centralizar reservas, tienda y fidelidad en una sola experiencia coherente.',
        technologies: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Cloudinary', 'Cloudflare'],
        images: [
          'https://res.cloudinary.com/dpnxbnqxu/image/upload/v1794109089/1_smmhan.png',
          'https://res.cloudinary.com/dpnxbnqxu/image/upload/v1794109090/2_lcnu9s.jpg',
          'https://res.cloudinary.com/dpnxbnqxu/image/upload/v1794109093/3_vxnsmv.png',
          'https://res.cloudinary.com/dpnxbnqxu/image/upload/v1794109094/4_zftkp6.png',
          'https://res.cloudinary.com/dpnxbnqxu/image/upload/v1794109074/5_zmamul.png',
          'https://res.cloudinary.com/dpnxbnqxu/image/upload/v1794109075/6_rrigci.png',
          'https://res.cloudinary.com/dpnxbnqxu/image/upload/v1794109080/7_eg8mkh.png',
          'https://res.cloudinary.com/dpnxbnqxu/image/upload/v1794109076/8_cqjyoa.png',
          'https://res.cloudinary.com/dpnxbnqxu/image/upload/v1794109077/9_cuvgli.jpg',
          'https://res.cloudinary.com/dpnxbnqxu/image/upload/v1794109076/10_mra106.jpg',
          'https://res.cloudinary.com/dpnxbnqxu/image/upload/v1794109078/11_yuxewu.jpg',
          'https://res.cloudinary.com/dpnxbnqxu/image/upload/v1794109080/12_onjuja.png',
          'https://res.cloudinary.com/dpnxbnqxu/image/upload/v1794109080/13_lwcsum.png',
          'https://res.cloudinary.com/dpnxbnqxu/image/upload/v1794109081/14_whrdc9.png',
          'https://res.cloudinary.com/dpnxbnqxu/image/upload/v1794109084/15_sijebi.png',
          'https://res.cloudinary.com/dpnxbnqxu/image/upload/v1794109085/17_ob14zj.png',
          'https://res.cloudinary.com/dpnxbnqxu/image/upload/v1794109089/18_xhpadc.png',
        ],
        currentImageIndex: 0,
        liveUrl: 'https://sgaesthetix.solvegrades.workers.dev/home',
      },
      {
        id: 'mkpu-ecommerce',
        type: 'ecommerce',
        title: 'MKPU Ecommerce',
        client: 'Mkapu-Import',
        date: 'Marzo - Abril 2026',
        description:
          'E-commerce de Mkapu Import: catálogo de productos importados por categorías y marcas, ficha con galería, carrito y pedido por WhatsApp, blog, libro de reclamaciones y panel administrativo para gestionar todo el contenido. Hecho con Next.js y desplegado en Cloudflare.',
        detailDescription:
          'Mkapu Import es una tienda online de productos importados: catálogo organizado por categorías y marcas, buscador y filtros, fichas con galería de imágenes y un carrito que arma el pedido y lo envía directo por WhatsApp, con códigos, cantidades y total.\n\nLa web pública incluye inicio con hero, más vendidos, nuevos ingresos, marcas y colaboradores, mapa de ubicación y video, además de blog, quiénes somos, contacto, términos, política de privacidad y libro de reclamaciones, que genera un PDF con número de ticket y avisa por correo.\n\nTodo el contenido se administra desde un panel propio: productos con recorte y edición de imágenes, categorías, marcas, banners, promociones, blog, colaboradores, empleados, videos, la sección "sobre nosotros" y la gestión de reclamos.\n\nEstá construido con Next.js (App Router), React y TypeScript, con Tailwind CSS para la interfaz. Las imágenes se sirven optimizadas desde Cloudinary y el sitio se despliega en Cloudflare para cargar rápido en todo el país.\n\nEl reto fue unir una vitrina rápida y un back office completo sin sacrificar SEO ni rendimiento: páginas optimizadas, imágenes ligeras y un flujo de compra sin fricción que termina en WhatsApp.',
        technologies: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Cloudinary', 'Cloudflare'],
        images: [
          'https://res.cloudinary.com/dpnxbnqxu/image/upload/v1796702447/1_ydzj7y.png',
          'https://res.cloudinary.com/dpnxbnqxu/image/upload/v1796702894/2_aprfb9.png',
          'https://res.cloudinary.com/dpnxbnqxu/image/upload/v1796702444/3_ztkzns.png',
          'https://res.cloudinary.com/dpnxbnqxu/image/upload/v1796702451/4_o8rcxd.png',
          'https://res.cloudinary.com/dpnxbnqxu/image/upload/v1796702592/5_rcweac.jpg',
          'https://res.cloudinary.com/dpnxbnqxu/image/upload/v1796702907/6_pdbkim.png',
          'https://res.cloudinary.com/dpnxbnqxu/image/upload/v1796702896/7_kzhysj.png',
          'https://res.cloudinary.com/dpnxbnqxu/image/upload/v1796702885/8_ryebed.jpg',
          'https://res.cloudinary.com/dpnxbnqxu/image/upload/v1796702888/9_hq0cij.jpg',
          'https://res.cloudinary.com/dpnxbnqxu/image/upload/v1796702890/10_g3qufr.png',
          'https://res.cloudinary.com/dpnxbnqxu/image/upload/v1796702449/11_rv2opq.png',
          'https://res.cloudinary.com/dpnxbnqxu/image/upload/v1796702444/12_jhojd1.png',
        ],
        currentImageIndex: 0,
        liveUrl: 'https://mkapu.com/',
      },
      {
        id: 'lunorion',
        type: 'web',
        title: 'Lunorion Labs',
        client: 'LUNORION LABS',
        date: 'Por confirmar',
        description:
          'SaaS multitenant para LUNORION Labs. Frontend en Angular con Signals, PrimeNG, Tailwind y SCSS; backend en Spring Boot con arquitectura Ports & Adapters y PostgreSQL.',
        detailDescription:
          'Lunorion Labs es una plataforma SaaS multitenant: una base pensada para que distintas organizaciones operen con sus propios usuarios, roles y datos, aislados entre sí.\n\nEl frontend está construido en Angular con Signals para el manejo de estado, PrimeNG para los componentes de interfaz, y Tailwind y SCSS para el diseño. El backend usa Spring Boot con arquitectura Ports & Adapters (hexagonal) y PostgreSQL como base de datos relacional.\n\nEl proyecto prioriza la separación de responsabilidades, la trazabilidad de la información y la escalabilidad del modelo multitenant. El reto fue diseñar una base sólida que permita incorporar nuevas funcionalidades sin comprometer el aislamiento de datos entre clientes.',
        technologies: ['Angular', 'TypeScript', 'Spring Boot', 'Java', 'PostgreSQL', 'Tailwind CSS'],
        images: [
          'https://res.cloudinary.com/dpnxbnqxu/image/upload/v1796705679/1_g7by3n.png',
        ],
        currentImageIndex: 0,
      },
      {
        id: 'tanish-ecommerce',
        type: 'ecommerce',
        title: 'Tanish Ecommerce',
        client: 'Tanish',
        date: 'Agosto - Diciembre 2026',
        description:
          'Tienda online con catálogo de productos, carrito y flujo de compra, enfocada en una experiencia visual limpia y directa.',
        detailDescription:
          'Tanish Ecommerce es una tienda online de productos con catálogo, carrito y flujo de compra. La propuesta prioriza una experiencia visual limpia y directa, con navegación simple y fichas claras.\n\nEstá desarrollada con Next.js y TypeScript, con estilos en SCSS. La estructura de componentes permite reutilizar tarjetas, filtros y bloques de contenido, y el renderizado del framework ayuda a mantener buenas cargas y SEO.\n\nEl proyecto se enfoca en reducir la fricción del recorrido de compra: del catálogo al carrito y del carrito al pedido, con una interfaz consistente en desktop y móvil.',
        technologies: ['Next.js', 'TypeScript', 'SCSS'],
        images: [
          'https://res.cloudinary.com/dpnxbnqxu/image/upload/v1796788873/1_jmf2wt.png',
          'https://res.cloudinary.com/dpnxbnqxu/image/upload/v1796788874/2_l8cwsp.jpg',
          'https://res.cloudinary.com/dpnxbnqxu/image/upload/v1796788874/3_y8vzdu.png',
          'https://res.cloudinary.com/dpnxbnqxu/image/upload/v1796788877/4_ldloj5.png',
          'https://res.cloudinary.com/dpnxbnqxu/image/upload/v1796788877/5_h0frsn.png',
          'https://res.cloudinary.com/dpnxbnqxu/image/upload/v1796788877/6_f6ut0p.png',
          'https://res.cloudinary.com/dpnxbnqxu/image/upload/v1796788877/7_dhlayt.png',
          'https://res.cloudinary.com/dpnxbnqxu/image/upload/v1796788878/8_hicsnd.jpg',
          'https://res.cloudinary.com/dpnxbnqxu/image/upload/v1796788878/9_zut20b.jpg',
          'https://res.cloudinary.com/dpnxbnqxu/image/upload/v1796788873/10_wgpjih.jpg',
          'https://res.cloudinary.com/dpnxbnqxu/image/upload/v1796788873/11_t8am4v.jpg',
          'https://res.cloudinary.com/dpnxbnqxu/image/upload/v1796788873/12_vgu6ij.jpg',
          'https://res.cloudinary.com/dpnxbnqxu/image/upload/v1796788873/13_udpf6v.png',
          'https://res.cloudinary.com/dpnxbnqxu/image/upload/v1796788873/14_vqmjso.png',
          'https://res.cloudinary.com/dpnxbnqxu/image/upload/v1796788873/15_fyzki0.png',
        ],
        currentImageIndex: 0,
        liveUrl: 'https://tanish-proxy.solvegrades.workers.dev/',
      },
      {
        id: 'mayori-boutique',
        type: 'ecommerce',
        title: 'Mayori Boutique',
        client: 'Mayori Boutique',
        date: 'En construcción',
        description:
          'E-commerce de moda con catálogo, colecciones y una experiencia de compra moderna. Desarrollado con Next.js y TypeScript. Actualmente en construcción, con modificaciones en camino.',
        detailDescription:
          'Mayori Boutique es una tienda online de moda con catálogo, colecciones y una experiencia de compra pensada para móvil. Está construida con Next.js y TypeScript.\n\nEl proyecto se encuentra en construcción: la base está lista y se están realizando modificaciones en el diseño y el flujo de compra. La imagen muestra el estado actual del sitio.',
        technologies: ['Next.js', 'TypeScript', 'SCSS'],
        images: [
          'https://res.cloudinary.com/dpnxbnqxu/image/upload/v1796789044/1_s7rick.png',
        ],
        currentImageIndex: 0,
      },
      {
        id: 'caba-ingenieria',
        type: 'landing',
        title: 'CABA Ingeniería',
        client: 'CABA Ingeniería',
        date: 'Diciembre 2026',
        description:
          'Sitio web corporativo para CABA Ingeniería: servicios, proyectos, información institucional y canales de contacto.',
        detailDescription:
          'CABA Ingeniería es el sitio corporativo de una empresa de ingeniería. Presenta los servicios, los proyectos realizados, la información institucional y los canales de contacto en una estructura clara y profesional.\n\nLa web está construida con Astro y TypeScript, con estilos en SCSS y componentes reutilizables. El enfoque está en el rendimiento: páginas ligeras, HTML estático y carga rápida, con una navegación directa entre secciones.\n\nEl diseño prioriza la confianza: jerarquía tipográfica, bloques de proyectos con imágenes y llamadas a la acción para contactar o solicitar una propuesta. El reto fue ordenar información técnica y corporativa sin saturar al visitante.',
        technologies: ['Astro', 'TypeScript', 'SCSS'],
        images: [
          'https://res.cloudinary.com/dpnxbnqxu/image/upload/v1796789644/1_xd4gqj.png',
          'https://res.cloudinary.com/dpnxbnqxu/image/upload/v1796789607/2_yqukxv.jpg',
          'https://res.cloudinary.com/dpnxbnqxu/image/upload/v1796789631/3_ibbqtx.png',
          'https://res.cloudinary.com/dpnxbnqxu/image/upload/v1796789636/4_avs09z.png',
          'https://res.cloudinary.com/dpnxbnqxu/image/upload/v1796789627/5_ef9egl.png',
          'https://res.cloudinary.com/dpnxbnqxu/image/upload/v1796789633/6_o3umtr.png',
          'https://res.cloudinary.com/dpnxbnqxu/image/upload/v1796789623/7_ccsynh.png',
          'https://res.cloudinary.com/dpnxbnqxu/image/upload/v1796789628/8_uipwpz.png',
          'https://res.cloudinary.com/dpnxbnqxu/image/upload/v1796789637/9_yvsh4g.jpg',
          'https://res.cloudinary.com/dpnxbnqxu/image/upload/v1796789603/10_bzkzvl.jpg',
          'https://res.cloudinary.com/dpnxbnqxu/image/upload/v1796789604/11_vvg2jo.jpg',
          'https://res.cloudinary.com/dpnxbnqxu/image/upload/v1796789606/12_mb57rr.jpg',
        ],
        currentImageIndex: 0,
        liveUrl: 'https://cabaingenieria.pages.dev/',
      },
      {
        id: 'solvegrades',
        type: 'landing',
        types: ['landing', 'web'],
        title: 'Solvegrades Technology',
        client: 'Solvegrades Technology',
        date: 'Octubre 2026',
        description:
          'Landing corporativa de Solvegrades Technology: servicios de e-commerce, sistemas de gestión, apps móviles y software a medida, casos de estudio, proceso de trabajo y contacto. Bilingüe español/inglés y desplegada en Cloudflare.',
        detailDescription:
          'Solvegrades es el sitio corporativo de Solvegrades Technology, una startup B2B de desarrollo de software con base en Lima. La web presenta qué hace la empresa, los servicios que ofrece y casos reales, y guía al visitante hacia el contacto con un CTA claro: "Empezar proyecto".\n\nLa página de inicio combina una propuesta de valor directa con bloques de servicios (webs corporativas, tiendas online, ERP/CRM, apps móviles y software a medida), un caso destacado (SG ERP), una selección de proyectos y el proceso de trabajo en cuatro pasos: entender, diseñar, construir y evolucionar. A ello se suman secciones de nosotros, preguntas frecuentes y contacto.\n\nEl sitio es bilingüe español/inglés con un selector de idioma persistente, navegación con transiciones entre páginas y un diseño propio con estética de terminal y guiños de código. El contenido está preparado para SEO: metadatos por página, etiquetas hreflang, Open Graph y textos orientados a servicios concretos.\n\nEstá construido con Astro y TypeScript, con estilos propios, imágenes optimizadas en Cloudinary y despliegue en Cloudflare para lograr cargas rápidas.',
        technologies: ['Astro', 'TypeScript', 'SCSS', 'Cloudinary', 'Cloudflare'],
        images: [
          'https://res.cloudinary.com/dpnxbnqxu/image/upload/v1796704016/1_q3bhnp.png',
          'https://res.cloudinary.com/dpnxbnqxu/image/upload/v1796704010/2_cii6ye.png',
          'https://res.cloudinary.com/dpnxbnqxu/image/upload/v1796703935/3_fehwuy.png',
          'https://res.cloudinary.com/dpnxbnqxu/image/upload/v1796703973/4_np5nyj.png',
          'https://res.cloudinary.com/dpnxbnqxu/image/upload/v1796703936/5_kovdkf.png',
          'https://res.cloudinary.com/dpnxbnqxu/image/upload/v1796703940/6_enhiot.png',
          'https://res.cloudinary.com/dpnxbnqxu/image/upload/v1796704019/7_tu4zrz.png',
          'https://res.cloudinary.com/dpnxbnqxu/image/upload/v1796704013/8_liqetd.png',
        ],
        currentImageIndex: 0,
        liveUrl: 'https://solvegrades.com/',
      },
    ],
  },
  {
    category: 'personal',
    label: 'Proyectos Personales',
    icon: 'pi pi-user',
    comment: '// Turning ideas into functional systems',
    projects: [
      {
        id: 'ocean-eye',
        type: 'app-mobile',
        types: ['app-mobile', 'web'],
        title: 'OceanEyesApp',
        client: 'Proyecto Personal',
        date: 'Febrero 2026',
        description:
          'Plataforma híbrida desarrollada para la Hackathon Ethereum Lima, enfocada en blockchain, para reportar pesca ilegal en tiempo real y orientada a pescadores y comunidades costeras del Perú. Permite enviar reportes anónimos con foto, video y geolocalización GPS, funciona en modo offline sincronizando al recuperar señal e incluye monitoreo de floraciones algales (HABs). Cada reporte verificado y las recompensas quedan registrados de forma inmutable y con prueba criptográfica en Arbitrum Sepolia, con wallet donde se acreditan los puntos por reportes verificados.',
        detailDescription:
          'OceanEyesApp es una plataforma híbrida, web y móvil, creada para la Hackathon Ethereum Lima. Su objetivo es que pescadores y comunidades costeras del Perú reporten pesca ilegal en tiempo real, incluso cuando no tienen conexión a internet.\n\nLa app permite enviar reportes anónimos con foto, video y geolocalización GPS. Si no hay señal, el reporte se guarda en el dispositivo y se sincroniza al recuperar la conexión. También incluye monitoreo de floraciones algales (HABs) para alertar a las comunidades costeras.\n\nCada reporte verificado y sus recompensas quedan registrados de forma inmutable en Arbitrum Sepolia, con prueba criptográfica, y una wallet acredita los puntos por reportes válidos. El frontend se construyó con React y React Native sobre Expo, con Firebase y Cloudflare para la infraestructura y Cloudinary para los medios.\n\nEl reto fue combinar una experiencia móvil sencilla con tecnología blockchain, funcionamiento offline y validación de reportes, sin perder claridad para usuarios con conectividad limitada.',
        technologies: ['React', 'React Native', 'Expo', 'Firebase', 'Cloudflare', 'Cloudinary'],
        images: [
          'https://res.cloudinary.com/dpnxbnqxu/image/upload/v1794107527/1_fbmb5e.png',
          'https://res.cloudinary.com/dpnxbnqxu/image/upload/v1794107529/2_jayqmn.jpg',
          'https://res.cloudinary.com/dpnxbnqxu/image/upload/v1794107530/3_mlztkr.png',
          'https://res.cloudinary.com/dpnxbnqxu/image/upload/v1794107530/4_afqrta.jpg',
          'https://res.cloudinary.com/dpnxbnqxu/image/upload/v1794107532/5_uk1rgq.jpg',
          'https://res.cloudinary.com/dpnxbnqxu/image/upload/v1794107536/6_s5elye.png',
          'https://res.cloudinary.com/dpnxbnqxu/image/upload/v1794107555/7_cn5qcl.jpg',
          'https://res.cloudinary.com/dpnxbnqxu/image/upload/v1794107569/8_swg2qn.png',
          'https://res.cloudinary.com/dpnxbnqxu/image/upload/v1794107570/9_aaarkg.png',
          'https://res.cloudinary.com/dpnxbnqxu/image/upload/v1794107526/10_rp1anp.png',
          'https://res.cloudinary.com/dpnxbnqxu/image/upload/v1794107517/11_ikprnq.png',
          'https://res.cloudinary.com/dpnxbnqxu/image/upload/v1794107516/12_qzxoij.png',
          'https://res.cloudinary.com/dpnxbnqxu/image/upload/v1794107517/13_vqgf2c.jpg',
          'https://res.cloudinary.com/dpnxbnqxu/image/upload/v1794107518/14_oj2mlt.jpg',
          'https://res.cloudinary.com/dpnxbnqxu/image/upload/v1794107524/15_rdjpu0.jpg',
          'https://res.cloudinary.com/dpnxbnqxu/image/upload/v1794107528/17_plaelw.jpg',
          'https://res.cloudinary.com/dpnxbnqxu/image/upload/v1794107528/18_xi3r0k.jpg',
        ],
        currentImageIndex: 0,
        liveUrl: 'https://ocean-eyes.solvegrades.workers.dev/',
        featured: true,
      },
      {
        id: 'comunidev',
        type: 'app-mobile',
        types: ['app-mobile', 'web'],
        title: 'ComuniDev',
        client: 'Proyecto Universitario',
        date: 'Agosto - Diciembre 2026',
        description:
          'App híbrida (web + móvil) nacida en un hackathon: red social profesional y bolsa de empleo para desarrolladores, reclutadores y empresas. Frontend Angular, backend Spring Boot con GraphQL/REST y app móvil.',
        detailDescription:
          'ComuniDev es una aplicación híbrida —web y móvil— nacida en un hackathon y concebida como red social profesional y bolsa de empleo para el ecosistema tech. Reúne en un mismo lugar el perfil del desarrollador, la publicación de contenido técnico y la búsqueda de oportunidades laborales, conectando talento con reclutadores y empresas sin fricción.\n\nLa plataforma web está construida con Angular y TypeScript, con componentes reutilizables, rutas protegidas y gestión de estado para sesiones, perfiles y publicaciones. El backend, desarrollado en Spring Boot con Java, expone una API híbrida GraphQL/REST que centraliza usuarios, ofertas, postulaciones, notificaciones y moderación de contenido, con autenticación por tokens y roles para candidatos, reclutadores y administradores. La mensajería, las notificaciones y el feed se actualizan en tiempo real mediante WebSockets, sin recargar la página.\n\nLa app móvil replica la experiencia principal: consultar el feed, recibir alertas de nuevas ofertas y postular desde el teléfono. La interfaz apuesta por una lectura clara del código, navegación rápida y un tema oscuro coherente con el mundo del desarrollo. Incluye landing pública, registro e inicio de sesión, panel de empleos, perfiles con stack tecnológico y un sistema de publicaciones con interacción social.\n\nEl proyecto incorpora además un módulo alineado con el ODS 12 (Producción y consumo responsables): un espacio para donar e intercambiar equipos y componentes electrónicos entre la comunidad, alargando su vida útil y reduciendo los residuos electrónicos.\n\nEntre los retos técnicos destacan la sincronización entre web y móvil sobre un mismo backend, el modelado de relaciones sociales y de reclutamiento en GraphQL, y la definición de una identidad visual consistente en ambos formatos.',
        technologies: ['Angular', 'TypeScript', 'Spring Boot', 'Java', 'GraphQL', 'WebSockets', 'App móvil'],
        images: [
          // Landing page
          'https://res.cloudinary.com/dpnxbnqxu/image/upload/v1796694918/1_daaaxs.png',
          'https://res.cloudinary.com/dpnxbnqxu/image/upload/v1796694918/2_lexsnv.png',
          'https://res.cloudinary.com/dpnxbnqxu/image/upload/v1796694918/3_zdkzj5.png',
          // Vista móvil
          'https://res.cloudinary.com/dpnxbnqxu/image/upload/v1796694923/M1_prvu93.jpg',
          'https://res.cloudinary.com/dpnxbnqxu/image/upload/v1796694932/M2_sjpesy.jpg',
          'https://res.cloudinary.com/dpnxbnqxu/image/upload/v1796694928/M3_umvv76.jpg',
          'https://res.cloudinary.com/dpnxbnqxu/image/upload/v1796694932/M4_oz2tb8.jpg',
          'https://res.cloudinary.com/dpnxbnqxu/image/upload/v1796694933/M5_slwmo2.jpg',
          'https://res.cloudinary.com/dpnxbnqxu/image/upload/v1796694936/M6_vqwykc.jpg',
          'https://res.cloudinary.com/dpnxbnqxu/image/upload/v1796694936/M7_rbr9ra.jpg',
          'https://res.cloudinary.com/dpnxbnqxu/image/upload/v1796694936/M8_xawfel.jpg',
          'https://res.cloudinary.com/dpnxbnqxu/image/upload/v1796694938/M9_j51he9.jpg',
          'https://res.cloudinary.com/dpnxbnqxu/image/upload/v1796694925/M10_llqmzv.jpg',
          'https://res.cloudinary.com/dpnxbnqxu/image/upload/v1796694927/M11_v0n5aw.jpg',
          'https://res.cloudinary.com/dpnxbnqxu/image/upload/v1796694929/M12_fwqmlg.jpg',
          // Web
          'https://res.cloudinary.com/dpnxbnqxu/image/upload/v1796694918/4_r8yxrg.png',
          'https://res.cloudinary.com/dpnxbnqxu/image/upload/v1796694918/5_slrxjl.png',
          'https://res.cloudinary.com/dpnxbnqxu/image/upload/v1796694919/6_aexfoq.png',
          'https://res.cloudinary.com/dpnxbnqxu/image/upload/v1796694922/7_wj5lap.png',
          'https://res.cloudinary.com/dpnxbnqxu/image/upload/v1796694918/8_o2dlb2.png',
          'https://res.cloudinary.com/dpnxbnqxu/image/upload/v1796694922/9_txj6kx.png',
          'https://res.cloudinary.com/dpnxbnqxu/image/upload/v1796694918/10_u02gml.png',
        ],
        currentImageIndex: 0,
        liveUrl: 'https://comunidev.pages.dev/',
      },
      {
        id: 'guardaya',
        type: 'app-mobile',
        types: ['app-mobile'],
        title: 'Guardaya',
        client: 'Por confirmar',
        date: 'En construcción',
        description:
          'App móvil (Flutter) para negocios que cobran con Yape/Plin: registra ventas con OCR de comprobantes, gestiona clientes, productos y reportes, y funciona offline con sincronización.',
        detailDescription:
          'GuardaYa es una app móvil para negocios que cobran por Yape o Plin. El cajero fotografía el comprobante y la app registra la venta con cliente, monto, fecha y tipo de pago, sin tener que buscarlo después en WhatsApp.\n\nUsa dos lectores OCR: Google ML Kit funciona sin internet y Gemini AI mejora la precisión cuando hay conexión. El cambio es automático y el usuario puede corregir los datos antes de guardar. Si se cae la red, la venta se guarda en el propio teléfono y se sincroniza al volver la conexión.\n\nEstá hecha con Flutter y Riverpod siguiendo Clean Architecture, con roles de administrador y empleado y pantallas de ventas, clientes, productos, empresas y reportes. Sigue en beta, con mejoras en curso.',
        technologies: ['Flutter', 'Dart', 'Riverpod', 'Clean Architecture', 'Google ML Kit', 'Gemini AI', 'go_router'],
        images: [
          'https://res.cloudinary.com/dpnxbnqxu/image/upload/v1796698337/1_gvxw7r.jpg',
        ],
        currentImageIndex: 0,
        portrait: true,
      },
    ],
  },
  {
    category: 'university',
    label: 'Proyectos Universitarios',
    icon: 'pi pi-graduation-cap',
    comment: '// Academic systems created during my university journey',
    projects: [
      {
        id: 'comunired',
        type: 'web',
        title: 'Comunired',
        client: 'Proyecto Universitario',
        date: 'Julio - Noviembre 2025',
        description:
          'Red social interactiva de reportes ciudadanos destinada al uso de municipalidades. Desarrollada con arquitectura moderna, implementa comunicación en tiempo real mediante GraphQL y Apollo Client, con gestión dinámica de servicios en MongoDB.',
        detailDescription:
          'Comunired.exe es una red social de reportes ciudadanos pensada para municipalidades. Los vecinos publican incidencias y la comuna gestiona las respuestas en un mismo espacio, con una experiencia cercana a una red social.\n\nEl sistema implementa comunicación en tiempo real mediante GraphQL y Apollo Client, y organiza los servicios de forma dinámica sobre MongoDB. El frontend está construido con Angular y el backend con Spring Boot.\n\nEl proyecto incluye publicación de reportes, interacción entre usuarios y administración de servicios municipales. Las imágenes se gestionan en Cloudinary.\n\nEl reto fue modelar una red social orientada a reportes ciudadanos y flujos de atención municipal, manteniendo actualizaciones en tiempo real y una interfaz comprensible para vecinos y funcionarios.',
        technologies: [
          'Angular',
          'GraphQl',
          'HTML',
          'CSS',
          'Spring Boot',
          'MongoDB',
          'Apollo Client',
          'Cloudinary',
        ],
        images: [
          'https://res.cloudinary.com/dpnxbnqxu/image/upload/v1773368008/PAGE-1_fdo2ua.png',
          'https://res.cloudinary.com/dpnxbnqxu/image/upload/v1773368012/PAGE-2_kz3xxw.png',
          'https://res.cloudinary.com/dpnxbnqxu/image/upload/v1773368007/PAGE-3_vx34rc.png',
          'https://res.cloudinary.com/dpnxbnqxu/image/upload/v1773368007/PAGE-4_sn0pw3.png',
          'https://res.cloudinary.com/dpnxbnqxu/image/upload/v1773368007/PAGE-5_daemo1.png',
          'https://res.cloudinary.com/dpnxbnqxu/image/upload/v1773368012/PAGE-6_akzuqm.png',
          'https://res.cloudinary.com/dpnxbnqxu/image/upload/v1773368008/PAGE-7_fohymp.png',
          'https://res.cloudinary.com/dpnxbnqxu/image/upload/v1773368008/PAGE-8_sqwow1.png',
          'https://res.cloudinary.com/dpnxbnqxu/image/upload/v1773368008/PAGE-9_utl470.png',
          'https://res.cloudinary.com/dpnxbnqxu/image/upload/v1773368006/PAGE-10_kdrog9.png',
          'https://res.cloudinary.com/dpnxbnqxu/image/upload/v1773368006/PAGE-11_ftpnee.png',
          'https://res.cloudinary.com/dpnxbnqxu/image/upload/v1773368005/PAGE-12_n6bhot.png',
          'https://res.cloudinary.com/dpnxbnqxu/image/upload/v1773368005/PAGE-13_lad6wa.png',
        ],
        currentImageIndex: 0,
      },
      {
        id: 'lead-upn',
        type: 'web',
        title: 'Lead UPN',
        client: 'Universidad Privada del Norte',
        date: 'Septiembre 2026',
        description:
          'Auki, el mentor IA de LEAD UPN para el Discover Day: una experiencia interactiva donde el visitante conversa con una mascota guía y, tras unas preguntas, descubre cuál de los cinco pilares del ecosistema LEAD es para él y cuál es su ruta. Incluye animaciones, fondo estelar, modo claro/oscuro, diseño responsive y captura de prospectos.',
        detailDescription:
          'Lead UPN es una experiencia interactiva creada para el Discover Day de la Universidad Privada del Norte. El visitante conversa con Auki, una mascota guía con IA, y tras unas preguntas descubre cuál de los cinco pilares del ecosistema LEAD es para él y cuál es su ruta.\n\nLa experiencia incluye animaciones, un fondo estelar, modo claro/oscuro, diseño responsive y captura de prospectos, de modo que el equipo de admisión puede dar seguimiento a los interesados.\n\nEstá construida con Next.js, React y TypeScript, con contenido multimedia en Cloudinary y despliegue en Cloudflare Pages. El reto fue convertir un cuestionario en una conversación fluida y entretenida, cuidando el rendimiento y la claridad en móvil.',
        technologies: ['Next.js', 'React', 'IA', 'TypeScript', 'Cloudinary', 'Cloudflare Pages'],
        images: [
          'https://res.cloudinary.com/dpnxbnqxu/image/upload/v1794110030/1_cj3mj0.png',
          'https://res.cloudinary.com/dpnxbnqxu/image/upload/v1794110026/2_iyeqde.jpg',
          'https://res.cloudinary.com/dpnxbnqxu/image/upload/v1794110031/3_ftevn4.png',
          'https://res.cloudinary.com/dpnxbnqxu/image/upload/v1794110027/4_htq7ct.jpg',
          'https://res.cloudinary.com/dpnxbnqxu/image/upload/v1794110026/5_whdeib.jpg',
          'https://res.cloudinary.com/dpnxbnqxu/image/upload/v1794110042/6_cbvuvb.png',
          'https://res.cloudinary.com/dpnxbnqxu/image/upload/v1794110029/7_pr2lit.png',
          'https://res.cloudinary.com/dpnxbnqxu/image/upload/v1794110029/8_onfzvb.png',
          'https://res.cloudinary.com/dpnxbnqxu/image/upload/v1794110043/9_wglbsk.png',
        ],
        currentImageIndex: 0,
        liveUrl: 'https://lead-discover-day-upn-site.pages.dev/',
      },
    ],
  },
];

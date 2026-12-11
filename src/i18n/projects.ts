export const projectsEn: Record<string, { description: string; detailDescription?: string }> = {
  mkapu: {
    description:
      'Single-tenant SaaS ERP for an import company based in Lima. It covers the full business cycle: quotations, sales, accounts receivable, logistics and real-time cash management. Microservices with hexagonal architecture, WebSockets, PDF receipts, WhatsApp/email automation and thermal reports.',
    detailDescription:
      'SG ERP is a single-tenant SaaS: a dedicated instance we built for Mkapu Import, an import company operating in Lima. It centralizes the entire business cycle in one platform: quotations, sales, accounts receivable, inventory and warehouses, purchases, logistics and real-time cash.\n\nEvery sale generates its PDF receipt and is sent automatically via WhatsApp and email; the system integrates with RENIEC to validate data and with SUNAT for electronic invoicing. Cash control includes reports and tickets for thermal printers.\n\nUnder the hood, the backend is built as microservices with hexagonal architecture in NestJS, real-time communication over WebSockets and MySQL as the database. The frontend is an Angular app with PrimeNG, and the whole environment is deployed with Docker.\n\nThe goal was to replace spreadsheets and manual processes with a traceable operation, with per-user permissions and up-to-date reports. The system keeps evolving with new modules and improvements based on daily operations.',
  },
  vestizo: {
    description:
      'Fashion e-commerce built with React and Next.js, SCSS styles, Cloudinary-optimized images and Cloudflare deployment. Includes a catalog by collections, info pages, blog and FAQ. Checkout redirects to the seller’s WhatsApp with personalized service and shipping across Peru. Accepts Visa, Yape and Plin.',
    detailDescription:
      'Vestizo Moda is the women\'s fashion online store of SEGAL UP MODA. It brings together clothing collections, information pages, a blog and FAQ in a mobile-first experience, with images optimized on Cloudinary and deployment on Cloudflare.\n\nThe purchase flow is simplified: when a customer selects a garment, she is redirected to the seller\'s WhatsApp with the product details, enabling personalized service and shipping across Peru. Payment is coordinated via Visa, Yape or Plin.\n\nThe frontend is built with React and Next.js, with SCSS styles and reusable components. The challenge was keeping an editorial, lightweight look without sacrificing speed: responsive images, lazy loading and clear navigation between collections.',
  },
  gasfiteria: {
    description:
      'Online plumbing e-commerce with a product catalog, categories and contact channels for quotes. Built with Angular and deployed on Vercel.',
    detailDescription:
      'Gasfitería en Línea is WHC\'s online catalog for plumbing products. It organizes items by category and presents product pages with the information for each item, designed so customers can find what they need and request a quote.\n\nThe site includes direct contact channels for inquiries and quotes, and a responsive design that works well on mobile. It is built with Angular and TypeScript, with a component structure that makes it easy to add products and categories.\n\nDeployment on Vercel enables fast releases and continuous updates. The challenge was organizing a large, technical catalog into simple, clear and easy-to-browse navigation.',
  },
  'sg-asthetix': {
    description:
      'Website for the SG Asthetix barbershop (Zona Fade), built with Next.js and deployed on Cloudflare. It presents services with price and duration, online booking, haircut gallery, barber team, locations with map, product store with cart and a loyalty program where every visit earns points redeemable for rewards. Includes direct WhatsApp contact and media managed in Cloudinary.',
    detailDescription:
      'Zona Fade is the website for the SG Asthetix barbershop: a digital storefront designed to turn visits into bookings and returning customers. It brings together services with price and duration, the barber team, the haircut gallery, locations with map and direct WhatsApp contact.\n\nOnline booking is the core of the project: the user picks a service and barber, checks availability and confirms in a few steps. It also includes a product store with cart and a loyalty program where every visit earns points redeemable for rewards, encouraging repeat visits.\n\nThe interface is built with Next.js, TypeScript and Tailwind CSS, deployed on Cloudflare for fast mobile loads. All media (haircuts, locations and products) is managed from Cloudinary, with automatic format and size optimization.\n\nThe main challenge was keeping a sharp urban look without sacrificing performance: optimized images, reusable components and mobile-first navigation, while bringing bookings, store and loyalty into one coherent experience.',
  },
  'mkpu-ecommerce': {
    description:
      'Mkapu Import e-commerce: imported product catalog by category and brand, product pages with gallery, cart and WhatsApp checkout, blog, complaints book and an admin panel to manage all content. Built with Next.js and deployed on Cloudflare.',
    detailDescription:
      'Mkapu Import is an online store for imported products: a catalog organized by categories and brands, search and filters, product pages with image gallery and a cart that builds the order and sends it straight to WhatsApp, with codes, quantities and total.\n\nThe public site includes a home with hero, best sellers, new arrivals, brands and partners, location map and video, plus blog, about us, contact, terms, privacy policy and a complaints book that generates a PDF with a ticket number and sends an email notification.\n\nAll content is managed from a custom panel: products with image cropping and editing, categories, brands, banners, promotions, blog, partners, employees, videos, the "about us" section and complaint management.\n\nIt is built with Next.js (App Router), React and TypeScript, with Tailwind CSS for the UI. Images are served optimized from Cloudinary and the site is deployed on Cloudflare for fast loading across the country.\n\nThe challenge was combining a fast storefront with a complete back office without sacrificing SEO or performance: optimized pages, lightweight images and a frictionless purchase flow that ends in WhatsApp.',
  },
  lunorion: {
    description:
      'Multitenant SaaS for LUNORION Labs. Angular frontend with Signals, PrimeNG, Tailwind and SCSS; Spring Boot backend with Ports & Adapters architecture and PostgreSQL.',
    detailDescription:
      'Lunorion Labs is a multitenant SaaS platform: a foundation designed so different organizations can operate with their own users, roles and data, isolated from each other.\n\nThe frontend is built with Angular using Signals for state management, PrimeNG for UI components, and Tailwind and SCSS for styling. The backend uses Spring Boot with a Ports & Adapters (hexagonal) architecture and PostgreSQL as the relational database.\n\nThe project prioritizes separation of concerns, information traceability and the scalability of the multitenant model. The challenge was designing a solid foundation that can add new features without compromising data isolation between clients.',
  },
  'tanish-ecommerce': {
    description:
      'Online store with product catalog, cart and checkout flow, focused on a clean and direct visual experience.',
    detailDescription:
      'Tanish Ecommerce is an online store with a product catalog, cart and checkout flow. The approach prioritizes a clean, direct visual experience with simple navigation and clear product pages.\n\nIt is built with Next.js and TypeScript, with SCSS styles. The component structure makes it easy to reuse cards, filters and content blocks, while the framework rendering helps keep good load times and SEO.\n\nThe project focuses on reducing friction in the purchase journey: from catalog to cart and from cart to order, with a consistent interface on desktop and mobile.',
  },
  'mayori-boutique': {
    description:
      'Fashion e-commerce with catalog, collections and a modern shopping experience. Built with Next.js and TypeScript. Currently under construction, with changes on the way.',
    detailDescription:
      'Mayori Boutique is a fashion online store with catalog, collections and a mobile-first shopping experience. It is built with Next.js and TypeScript.\n\nThe project is under construction: the base is ready and changes are being made to the design and the purchase flow. The image shows the current state of the site.',
  },
  'caba-ingenieria': {
    description:
      'Corporate website for CABA Ingeniería: services, projects, institutional information and contact channels.',
    detailDescription:
      'CABA Ingeniería is the corporate site of an engineering company. It presents services, completed projects, institutional information and contact channels in a clear, professional structure.\n\nThe site is built with Astro and TypeScript, with SCSS styles and reusable components. The focus is performance: lightweight pages, static HTML and fast loading, with direct navigation between sections.\n\nThe design prioritizes trust: typographic hierarchy, project blocks with images and calls to action to get in touch or request a proposal. The challenge was organizing technical and corporate information without overwhelming visitors.',
  },
  solvegrades: {
    description:
      'Corporate landing page for Solvegrades Technology: e-commerce, management systems, mobile apps and custom software services, case studies, work process and contact. Bilingual Spanish/English and deployed on Cloudflare.',
    detailDescription:
      'Solvegrades is the corporate site of Solvegrades Technology, a B2B software development startup based in Lima. The site explains what the company does, the services it offers and real cases, and guides visitors to contact with a clear CTA: "Start a project".\n\nThe home page combines a direct value proposition with service blocks (corporate websites, online stores, ERP/CRM, mobile apps and custom software), a featured case (SG ERP), a selection of projects and the work process in four steps: understand, design, build and evolve. It also includes about, FAQ and contact sections.\n\nThe site is bilingual Spanish/English with a persistent language selector, page transitions and a custom design with a terminal aesthetic and code hints. Content is prepared for SEO: per-page metadata, hreflang tags, Open Graph and service-focused copy.\n\nIt is built with Astro and TypeScript, with custom styles, images optimized on Cloudinary and deployment on Cloudflare for fast loading.',
  },
  'ocean-eye': {
    description:
      'Hybrid platform built for the Ethereum Lima Hackathon, focused on blockchain, to report illegal fishing in real time and aimed at fishers and coastal communities in Peru. It allows anonymous reports with photo, video and GPS location, works offline and syncs when signal returns, and includes harmful algal bloom (HAB) monitoring. Each verified report and its rewards are recorded immutably with cryptographic proof on Arbitrum Sepolia, with a wallet where points for verified reports are credited.',
    detailDescription:
      'OceanEyesApp is a hybrid platform, web and mobile, created for the Ethereum Lima Hackathon. Its goal is for fishers and coastal communities in Peru to report illegal fishing in real time, even without an internet connection.\n\nThe app allows anonymous reports with photo, video and GPS location. If there is no signal, the report is stored on the device and synced when the connection returns. It also includes harmful algal bloom (HAB) monitoring to alert coastal communities.\n\nEach verified report and its rewards are recorded immutably on Arbitrum Sepolia, with cryptographic proof, and a wallet credits points for valid reports. The frontend was built with React and React Native on Expo, with Firebase and Cloudflare for infrastructure and Cloudinary for media.\n\nThe challenge was combining a simple mobile experience with blockchain technology, offline operation and report validation, without losing clarity for users with limited connectivity.',
  },
  comunidev: {
    description:
      'Hybrid app (web + mobile) born at a hackathon: a professional social network and job board for developers, recruiters and companies. Angular frontend, Spring Boot backend with GraphQL/REST and a mobile app.',
    detailDescription:
      'ComuniDev is a hybrid app — web and mobile — born at a hackathon and conceived as a professional social network and job board for the tech ecosystem. It brings together the developer profile, technical content publishing and job opportunities, connecting talent with recruiters and companies without friction.\n\nThe web platform is built with Angular and TypeScript, with reusable components, protected routes and state management for sessions, profiles and posts. The backend, developed in Spring Boot with Java, exposes a hybrid GraphQL/REST API that centralizes users, jobs, applications, notifications and content moderation, with token authentication and roles for candidates, recruiters and administrators. Messaging, notifications and the feed update in real time over WebSockets, without reloading the page.\n\nThe mobile app replicates the core experience: browsing the feed, receiving alerts about new jobs and applying from the phone. The interface favors clear code reading, fast navigation and a dark theme consistent with the development world. It includes a public landing page, sign up and login, a jobs panel, profiles with tech stack and a posts system with social interaction.\n\nThe project also includes a module aligned with SDG 12 (Responsible consumption and production): a space to donate and exchange electronic equipment and components within the community, extending their useful life and reducing e-waste.\n\nTechnical challenges include syncing web and mobile on the same backend, modeling social and recruiting relationships in GraphQL, and defining a consistent visual identity across both formats.',
  },
  guardaya: {
    description:
      'Mobile app (Flutter) for businesses that collect payments with Yape/Plin: it records sales with receipt OCR, manages customers, products and reports, and works offline with syncing.',
    detailDescription:
      'GuardaYa is a mobile app for businesses that collect payments through Yape or Plin. The cashier photographs the receipt and the app records the sale with customer, amount, date and payment type, without having to search for it later on WhatsApp.\n\nIt uses two OCR readers: Google ML Kit works without internet and Gemini AI improves accuracy when there is a connection. Switching is automatic and the user can correct the data before saving. If the network drops, the sale is stored on the phone and synced when the connection returns.\n\nIt is built with Flutter and Riverpod following Clean Architecture, with admin and employee roles and screens for sales, customers, products, companies and reports. It remains in beta, with improvements in progress.',
  },
  comunired: {
    description:
      'Interactive social network for citizen reports aimed at municipalities. Built with a modern architecture, it implements real-time communication through GraphQL and Apollo Client, with dynamic service management in MongoDB.',
    detailDescription:
      'Comunired.exe is a citizen-report social network designed for municipalities. Residents publish incidents and the city manages responses in the same space, with an experience close to a social network.\n\nThe system implements real-time communication through GraphQL and Apollo Client, and organizes services dynamically on MongoDB. The frontend is built with Angular and the backend with Spring Boot.\n\nThe project includes report publishing, interaction between users and municipal service administration. Images are managed on Cloudinary.\n\nThe challenge was modeling a social network focused on citizen reports and municipal service flows, while keeping real-time updates and an interface that is understandable for both residents and officials.',
  },
  'lead-upn': {
    description:
      'Auki, the AI mentor of LEAD UPN for Discover Day: an interactive experience where visitors chat with a guide mascot and, after a few questions, discover which of the five pillars of the LEAD ecosystem fits them and what their path is. Includes animations, a starry background, light/dark mode, responsive design and lead capture.',
    detailDescription:
      'Lead UPN is an interactive experience created for the Discover Day of Universidad Privada del Norte. Visitors chat with Auki, an AI guide mascot, and after a few questions discover which of the five pillars of the LEAD ecosystem fits them and what their path is.\n\nThe experience includes animations, a starry background, light/dark mode, responsive design and lead capture, so the admissions team can follow up with interested visitors.\n\nIt is built with Next.js, React and TypeScript, with media on Cloudinary and deployment on Cloudflare Pages. The challenge was turning a questionnaire into a fluid and entertaining conversation while caring for performance and clarity on mobile.',
  },
};

export const typeLabelsEn: Record<string, string> = {
  erp: 'ERP',
  landing: 'Landing',
  ecommerce: 'E-commerce',
  'app-mobile': 'App Mobile',
  web: 'Web',
};

export const categoryLabelsEn: Record<string, string> = {
  business: 'Business',
  personal: 'Personal',
  university: 'University',
};

export const datesEn: Record<string, string> = {
  'Diciembre 2025 - Actual': 'December 2025 - Present',
  'Marzo 2026': 'March 2026',
  'Marzo - Abril 2026': 'March - April 2026',
  'Abril - Mayo 2026': 'April - May 2026',
  'Julio - Septiembre 2026': 'July - September 2026',
  'Agosto - Diciembre 2026': 'August - December 2026',
  'Septiembre 2026': 'September 2026',
  'Octubre 2026': 'October 2026',
  'Diciembre 2026': 'December 2026',
  'Febrero 2026': 'February 2026',
  'Julio - Noviembre 2025': 'July - November 2025',
  'En construcción': 'Under construction',
  'Por confirmar': 'To be confirmed',
};

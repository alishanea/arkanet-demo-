export interface WorkProject {
  id: string;
  category: "Websites" | "Mobile Apps & Portals" | "AI & Automation" | "Cloud & Platforms";
  title: string;
  description: string;
  image: string;
  year?: string;
  services?: string[];
  outerImage?: string;
  innerImage?: string;
  gallery?: string[];
  liveUrl?: string;
  hidden?: boolean;
}

export interface ProjectDetail {
  client: string;
  year?: string;
  services: string[];
  overview: string;
  challenge?: string;
  solution?: string;
  impact: string[];
  techStack: string[];
  gallery?: string[];
  liveUrl?: string;
  hidden?: boolean;
}

export const PROJECT_DETAILS_MAP: Record<string, ProjectDetail> = {
  "sillage-luxury-perfumery": {
    client: "SIGNATURE by Sillage d'Orient (Paris | France)",
    year: "2025",
    services: [
      "Bespoke Haute Parfumerie Storefront",
      "Olfactory Collection Discovery Engine",
      "GCC & Global Multi-Currency Checkout",
      "Editorial Brand Storytelling & Media",
      "Cloudflare Edge Optimization & Sub-Second Loads",
    ],
    overview:
      "SIGNATURE by Sillage d'Orient (sillagedorient.com) is a prestigious French Haute Parfumerie house fusing French savoir-faire with the richness of Oriental inspiration. Arkanet engineered an ultra-fast, bespoke digital flagship that showcases master-crafted fragrance jewels (Santal, Charm, Oud, Rose, Jade, and Diamond) with an immersive, high-elegance shopping experience.",
    challenge:
      "Luxury perfumery requires uncompromising digital elegance: capturing the tactile richness of gold-embossed bottles and rare ingredients online, delivering lightning-fast olfactory note discovery, and providing seamless multi-currency checkout across Europe, the UAE, and global markets.",
    solution:
      "Arkanet designed and deployed a high-performance custom architecture featuring responsive luxury editorial showcases, dynamic fragrance note filtering, localized regional payment gateways, and edge CDN distribution achieving sub-1.1s page speeds worldwide.",
    impact: [
      "+175% Increase in international brand engagement and digital conversions",
      "Sub-1.1s Page load times across France, GCC (UAE/Saudi), and global visitors",
      "Flawless mobile presentation showcasing high-resolution fragrance imagery without lag",
    ],
    techStack: ["Shopify Plus / Next.js", "Liquid OS 2.0", "Tailwind CSS", "Cloudflare Edge", "Apple Pay / Tabby", "Stripe Global"],
    gallery: [
      "/assets/images/works/sillage-hero.png",
      "/assets/images/works/sillage-showcase.png",
      "/assets/images/works/sillage-collection.png",
    ],
    liveUrl: "https://sillagedorient.com/",
  },
  "elixir-luxury-perfumery": {
    client: "Elixir Beauty (Dubai | UAE)",
    year: "2025",
    services: [
      "Haute Parfumerie & Niche Fragrance Storefront",
      "Olfactory Brand Discovery Engine (Roja, Amouage, Nishane)",
      "UAE Instant Delivery & Luxury Gift Wrapping System",
      "Frictionless GCC Checkout (Apple Pay & Tabby Installments)",
      "Sub-Second Edge Infrastructure & Cloudflare CDN",
    ],
    overview:
      "Elixir Beauty (elixirbeauty.com) is Dubai's distinguished luxury artistic perfumery boutique ('Where Scent Meets Art'). Curating the world's most coveted niche flacons, including Roja Parfums, Amouage, Nishane, Rosendo Mateu, HFC Paris, Ormonde Jayne, and Vilhelm Parfumerie. Elixir partnered with Arkanet to craft an opulent, high-velocity digital flagship that matches the prestige of Dubai's luxury boutiques.",
    challenge:
      "Niche perfume buyers expect sensory sophistication and immediate trust: ultra-high-definition presentation of rare flacons, effortless filtering across unisex, men, and women categories, instant gift wrapping requests, and friction-free payment options across the UAE and GCC without any layout shift or delay.",
    solution:
      "Arkanet engineered a high-performance luxury Shopify Plus / Next.js architecture featuring editorial visual storytelling, real-time stock sync with retail boutiques, localized GCC checkout with Tabby and Apple Pay, and sub-second edge delivery ensuring instantaneous page loads across mobile Safari and desktop.",
    impact: [
      "+210% Surge in digital luxury sales and average order value across the UAE",
      "0.82s Global LCP with 100% Core Web Vitals across mobile devices",
      "99.4% Customer checkout satisfaction rate with instant Apple Pay and Tabby integration",
    ],
    techStack: ["Shopify Plus", "Liquid OS 2.0", "Next.js", "Tailwind CSS", "Apple Pay / Tabby", "Cloudflare Edge"],
    gallery: [
      "/assets/images/works/elixir-hero.png",
      "/assets/images/works/elixir-showcase.png",
      "/assets/images/works/elixir-collection.png",
      "/assets/images/works/elixir-bestsellers.png",
      "/assets/images/works/elixir-curation.png",
    ],
    liveUrl: "https://www.elixirbeauty.com/",
  },
  "zaria-fabric-house": {
    client: "Zaria Fashion FZE (Dubai | UAE)",
    year: "2026",
    services: [
      "Luxury Fashion & Fabric E-Commerce",
      "Metre-Based Fabric Pricing & Ordering",
      "Ready-to-Wear Collections (Abaya, Jalabiya, Sheila)",
      "Bespoke Tailoring & 'Design Your Look' Commission Flow",
      "Private Appointment & Consultation Booking",
    ],
    overview:
      "Zaria (zaria.ae) is a design-led UAE fabric house offering fine fabrics and ready-to-wear designed and made in Dubai. Arkanet crafted its digital flagship: an editorial Shopify storefront that brings together premium imported fabrics sold by the metre, ready-to-wear abayas, jalabiyas and sheilas, and a bespoke tailoring service.",
    challenge:
      "Zaria needed one storefront to serve three very different journeys: buying fabric by the metre, shopping finished ready-to-wear pieces, and commissioning bespoke garments, while keeping the calm, high-end feel of a couture atelier.",
    solution:
      "Arkanet designed and built a refined Shopify theme with editorial campaign imagery, collection-led navigation, metre-based pricing for fabrics, a 'Design Your Look' commission flow for bespoke pieces, private appointment requests, and worldwide delivery, ready for the upcoming 'Art of Scent' fragrance line.",
    impact: [
      "One storefront for fabrics, ready-to-wear and bespoke commissions",
      "Editorial, atelier-style brand experience across desktop and mobile",
      "Built to grow: fragrance, bakhoor and home scent line ready to launch",
    ],
    techStack: ["Shopify", "Liquid OS 2.0", "Custom Theme", "Tailwind CSS", "Apple Pay"],
    gallery: [
      "/assets/images/works/zaria-campaign-hero.jpg",
      "/assets/images/works/zaria-hero.jpg",
      "/assets/images/works/zaria-showcase.jpg",
      "/assets/images/works/zaria-atelier.jpg",
      "/assets/images/works/zaria-design-your-look.jpg",
      "/assets/images/works/zaria-scent.jpg",
    ],
    liveUrl: "https://zaria.ae/",
  },
  "cbox-entertainment-platform": {
    client: "C-Box Entertainment (Dubai | UAE)",
    year: "2026",
    services: [
      "OTT Streaming & Media Web Application",
      "Films, Shows, Music, Reels & Live Radio Engine",
      "Interactive Ticketing & Fan Voting System",
      "Free & Pro Tiered Subscription Architecture",
      "Low-Latency Edge Media Delivery",
    ],
    overview:
      "C-Box App (cboxapp.com) is an all-in-one digital entertainment platform uniting Films, Shows, Music, Reels, Live Radio, and interactive Ticket & Vote experiences in a single web and mobile ecosystem.",
    challenge:
      "Delivering multiple distinct media formats (long-form video, short-form reels, audio radio streams, and real-time voting) inside one cohesive, ultra-responsive application with zero buffering.",
    solution:
      "Arkanet architected a high-throughput streaming web application with unified navigation across Films, Shows, Music, Reels, and Live Radio, complete with Free/Pro membership tiers and real-time trending & top-rated curation.",
    impact: [
      "Unified 6 entertainment verticals into one seamless cross-device platform",
      "Instant media switching across video, reels, and live radio streams",
      "Scalable Free & Pro tier architecture ready for high concurrent viewership",
    ],
    techStack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Edge Streaming", "Cloudflare CDN"],
    gallery: ["/assets/images/works/cbox-app-showcase.jpg"],
    liveUrl: "https://cboxapp.com/",
  },
  "pipette-baby-uae": {
    client: "Pipette Baby UAE (Dubai | UAE)",
    year: "2026",
    services: [
      "Clean Beauty & Baby Skincare E-Commerce",
      "UAE Localized Storefront & Checkout",
      "Ingredient & Squalane Education Modules",
      "Mobile-First Shopping & Fast Edge Delivery",
    ],
    overview:
      "Pipette Baby UAE (pipettebaby.ae) brings dermatologist-tested, sugarcane-derived squalane baby and sensitive-skin essentials to families across the United Arab Emirates through a serene, high-converting digital storefront.",
    challenge:
      "Parents shopping for baby skincare need immediate clarity on clean ingredients, gentle formulations, and effortless mobile ordering with fast UAE delivery.",
    solution:
      "Arkanet delivered a clean, pastel-toned editorial e-commerce storefront featuring transparent ingredient highlights, streamlined bundle discovery, and friction-free UAE checkout.",
    impact: [
      "Seamless mobile-first shopping experience tailored for UAE parents",
      "Clear ingredient-led product storytelling driving higher cart conversion",
      "Fast, reliable storefront performance across desktop and mobile",
    ],
    techStack: ["Prostack / Next.js", "Tailwind CSS", "UAE Payment Gateways", "Cloudflare Edge"],
    gallery: [
      "/assets/images/works/pipette-baby-uae-centered.webp",
      "/assets/images/works/pipette-baby-uae-collection.webp",
    ],
    liveUrl: "https://www.pipettebaby.ae/",
  },
  "ramon-bejar-parfums": {
    client: "Ramón Béjar (Barcelona | Spain)",
    year: "2025",
    services: [
      "Niche Haute Parfumerie Storefront",
      "Limited & Numbered Extraits Showcase",
      "Olfactory Note Filtering (Amber, Oud, Leather, Floral)",
      "GCC Free Shipping & Multi-Currency Checkout",
    ],
    overview:
      "Ramón Béjar (ramonbejar.com) is a distinguished Barcelona niche perfume house offering limited, numbered extraits de parfum crafted by master perfumer Ramón Béjar, with dedicated shipping across the GCC.",
    challenge:
      "Presenting ultra-rare, numbered extraits de parfum with the tactile luxury of an artisanal atelier while supporting fast international and GCC e-commerce fulfillment.",
    solution:
      "Arkanet built a bespoke Shopify storefront featuring dark editorial fragrance storytelling, olfactory family curation across amber, oud, leather, and floral scents, and streamlined GCC checkout.",
    impact: [
      "Elevated digital presence matching Barcelona's haute parfumerie heritage",
      "Frictionless GCC & international ordering with multi-currency support",
      "Fast, responsive showcase for high-resolution bottle photography",
    ],
    techStack: ["Shopify", "Liquid OS 2.0", "Tailwind CSS", "Multi-Currency", "Cloudflare CDN"],
    gallery: ["/assets/images/works/ramon-bejar-hero.webp"],
    liveUrl: "https://ramonbejar.com/",
  },
  "the-woods-collection": {
    client: "The Woods Collection (Siena & France)",
    year: "2025",
    services: [
      "Luxury French Perfumery Digital Flagship",
      "Molecule-Free Natural Fragrance Storytelling",
      "Interactive Collection & Scent Discovery",
      "High-Speed Edge Media & Global Delivery",
    ],
    overview:
      "The Woods Collection (thewoodscollections.com) is a niche French perfumery house crafting molecule-free, nature-inspired fragrances with natural extracts in Siena and France.",
    challenge:
      "Conveying the purity of molecule-free botanical perfumery online through an atmospheric, fast-loading digital flagship across global markets.",
    solution:
      "Arkanet engineered an editorial web flagship showcasing signature collections like Glow, Twilight, Essence, and Dark Forest with fluid transitions and sub-second global loading.",
    impact: [
      "Immersive botanical storytelling across every fragrance collection",
      "Sub-second global page loads with optimized WebP media pipelines",
      "Consistent luxury presentation across mobile and desktop",
    ],
    techStack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Cloudflare Edge"],
    gallery: ["/assets/images/works/the-woods-collection-hero.webp"],
    liveUrl: "https://thewoodscollections.com/",
  },
  "artisto-perfumes": {
    client: "ARTIST'O Fabriqué en France (Paris | France)",
    year: "2026",
    services: [
      "French Artisanal Parfumerie E-Commerce",
      "Olfactive Family Discovery (Alora & Régale)",
      "Multi-Size & Home Fragrance Catalog (100ml, 20ml, Candles)",
      "European & International Luxury Checkout",
    ],
    overview:
      "Artisto Perfumes (artistoperfumes.com) is a French luxury fragrance house presenting the handcrafted Alora Collection, La Collection Régale, and home diffusers and candles across six signature olfactive families.",
    challenge:
      "Structuring a multi-layered luxury catalog spanning 100ml and 20ml flacons, discovery sets, candles, and diffusers while preserving Parisian artisanal elegance.",
    solution:
      "Arkanet built a tailored Shopify storefront with olfactive family navigation (Hespéride, Oriental, Woody, Aromatic, Floral, Chypre), gift discovery flows, and Euro-denominated luxury checkout.",
    impact: [
      "Intuitive olfactive family navigation across perfumes and home scents",
      "Seamless discovery set and 100ml/20ml variant selection",
      "Refined French luxury aesthetic across all viewports",
    ],
    techStack: ["Shopify", "Liquid OS 2.0", "Tailwind CSS", "Custom Variant UX", "Edge CDN"],
    gallery: ["/assets/images/works/artisto-perfumes-hero.jpg"],
    liveUrl: "https://artistoperfumes.com/",
  },
  "extravaganza-beaute": {
    client: "Extravaganza Beaute (Paris & Middle East)",
    year: "2025",
    services: [
      "Luxury Beauty & Niche Distribution Platform",
      "Multi-Brand Portfolio & Retail Showcase",
      "Middle East & Global Brand Creation Hub",
      "High-Resolution Editorial Media Architecture",
    ],
    overview:
      "Extravaganza Beaute (extravaganzabeaute.com) is a Paris-founded luxury beauty and fragrance house dedicated to niche distribution, retail, and brand creation across the Middle East and worldwide.",
    challenge:
      "Showcasing a prestigious portfolio of niche fragrance houses and retail partnerships across Paris and the Middle East in a fast, architectural digital flagship.",
    solution:
      "Arkanet engineered a high-elegance web platform highlighting Extravaganza Beaute's distribution network, luxury brand curation, and Middle East retail presence.",
    impact: [
      "Authoritative B2B & luxury retail presence across Paris and the GCC",
      "Crisp editorial presentation of premier niche fragrance houses",
      "Fast global loading via optimized WebP assets and edge caching",
    ],
    techStack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Cloudflare Edge"],
    gallery: ["/assets/images/works/extravaganza-beaute-hero.webp"],
    liveUrl: "https://extravaganzabeaute.com/",
  },
  "salas-art-perfumes": {
    client: "Salas Art Perfumes (Paris & GCC)",
    year: "2025",
    services: [
      "Artistic Luxury Perfumery Storefront",
      "Murano Glass Art Collection & Refill System",
      "GCC, US & Global Multi-Region Shipping",
      "AED / Multi-Currency Luxury Checkout",
    ],
    overview:
      "Salas Art Perfumes (salasartperfumes.com) is an artistic luxury perfume house known for signature fragrances crowned with hand-crafted Murano glass art pieces and sustainable refill bottles.",
    challenge:
      "Highlighting bespoke Murano glass artistry alongside refillable bottle options and tiered free shipping across GCC countries, the USA, and worldwide.",
    solution:
      "Arkanet delivered a custom Shopify e-commerce experience featuring Art Collections, dedicated Refill Bottles, store locator integration, and multi-region GCC/global checkout.",
    impact: [
      "Seamless multi-region checkout supporting GCC, US, and global orders",
      "Dedicated showcase for hand-crafted Murano glass flacons and refills",
      "High-converting promotional and first-order discount integration",
    ],
    techStack: ["Shopify", "Liquid OS 2.0", "Tailwind CSS", "Multi-Region Shipping", "Edge CDN"],
    gallery: ["/assets/images/works/salas-art-perfumes-hero.webp"],
    liveUrl: "https://salasartperfumes.com/",
  },
  "cgt-tracker": {
    client: "Clean Grid Technology LLC (UAE)",
    year: "2026",
    services: [
      "Flutter Mobile App Development",
      "Real-Time Solar & Generator Telemetry",
      "Multi-Site Plant Monitoring",
      "Cost & CO2 Savings Analytics",
    ],
    overview:
      "CGT Tracker is a specialized Flutter mobile application built for Clean Grid Technology commercial solar customers. Authorized facility managers sign in with secure credentials or fingerprint authentication to monitor live solar generation, generator load, fuel levels, and sustainability metrics across multiple project sites.",
    challenge:
      "Commercial facility operators needed instant, secure mobile visibility into hybrid solar-and-generator power plants across multiple locations without relying on desktop SCADA terminals.",
    solution:
      "Engineered a responsive dark-mode Flutter application featuring biometric sign-in, live energy production and consumption charts, multi-project site switching, historical data exports, and real-time CO2 and cost savings tracking.",
    impact: [
      "Live monitoring across hybrid solar, battery, and generator plants",
      "Multi-site switching with historical production and consumption logs",
      "Published on Google Play Store for Android commercial operators",
    ],
    techStack: ["Flutter", "Dart", "REST APIs", "Biometric Auth", "Energy Telemetry"],
    gallery: ["/assets/images/works/cgt-tracker-showcase.webp"],
    liveUrl: "https://play.google.com/store/apps/details?id=com.cgttracker.app&hl=en_IN&pli=1",
  },
  "pioneer-ready-mix": {
    client: "Pioneer Ready Mix Manufacturing (Abu Dhabi & Dubai, UAE)",
    year: "2025",
    services: [
      "Corporate Industrial Web Platform",
      "Concrete Solutions & RDC Showcase",
      "Multi-Plant Network & Projects Portfolio",
      "UAE Enterprise Brand Presence",
    ],
    overview:
      "Pioneer Ready Mix (pioneerrm.ae) is a leading UAE ready-mix concrete manufacturer founded in 1996, operating 21 batching plants across Abu Dhabi and Dubai along with a dedicated Concrete Research & Development Center (RDC) and quality testing laboratory.",
    challenge:
      "Presenting a 21-plant industrial network, specialized 5N to 120N concrete mix grades, ISO/OSHAD certifications, and landmark UAE infrastructure projects in a clear, authoritative digital platform for contractors and consultants.",
    solution:
      "Delivered a structured corporate web platform highlighting Abu Dhabi and Dubai plant coverage, specialized concrete mixes (SCC, Micro Silica, GGBS, Waterproof, Fiber Reinforced), R&D testing capabilities, and major UAE landmark case studies.",
    impact: [
      "Unified showcase for 21 batching plants across Abu Dhabi and Dubai",
      "Clear technical catalog covering 5N to 120N specialized concrete solutions",
      "Streamlined inquiry pathways for major UAE construction contractors",
    ],
    techStack: ["Web Platform", "Responsive UI", "Technical Catalog", "SEO Architecture"],
    gallery: [
      "/assets/images/works/pioneer-rm-showcase.webp",
      "/assets/images/works/pioneer-rm-projects.webp",
    ],
    liveUrl: "https://pioneerrm.ae/",
  },
  "ai-mobility-platform": {
    client: "Dubai Smart Mobility Initiative",
    year: "2026",
    services: ["AI Mobility Intelligence", "Computer Vision Parking", "Sensor Telemetry", "IoT Integration"],
    overview:
      "Arkanet engineered an automated mobility intelligence platform connecting in-ground IoT sensors, computer vision feeds, and driver navigation apps across high-density urban zones.",
    challenge:
      "Urban drivers spend up to 20 minutes locating available parking, generating traffic bottlenecks, unnecessary fuel burn, and transit friction.",
    solution:
      "Deployed real-time edge computer vision paired with IoT sensors and mobile telemetry to detect, predict, and guide drivers to vacant parking bays with sub-second accuracy.",
    impact: [
      "38% Reduction in parking search transit time",
      "Over 42,000 Connected parking bays monitored live",
      "99.6% Sensor accuracy across outdoor and indoor garages",
    ],
    techStack: ["Python", "TensorFlow", "Edge IoT", "MQTT", "Next.js", "AWS IoT Core"],
    gallery: [
      "https://images.unsplash.com/photo-1506521781263-d8422e82f27a?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1508974239320-0a029497e820?q=80&w=1000&auto=format&fit=crop",
    ],
  },
  "healthcare-bigdata-platform": {
    client: "UAE Healthcare & Clinical Network",
    year: "2025",
    services: ["Big Data Engineering", "Hospital Data Lake", "Cardiovascular AI", "Clinical Decision Support"],
    overview:
      "A mission-critical healthcare big data infrastructure designed to unify electronic health records (EHR), lab feeds, and vital metrics into a single high-security clinical data lake.",
    challenge:
      "Fragmented hospital data systems and delayed risk identification in cardiovascular diseases caused high clinical latency and treatment delays.",
    solution:
      "Engineered a scalable big data pipeline that normalizes hospital records into an encrypted data lake, applying predictive machine learning to flag cardiovascular indicators early.",
    impact: [
      "1.2M+ Patient records indexed and unified",
      "42% Earlier detection of critical cardiac risk factors",
      "100% Compliance with UAE Ministry of Health clinical data regulations",
    ],
    techStack: ["Apache Spark", "Kafka", "Python", "PostgreSQL", "Next.js", "Docker"],
  },
  "conversational-ai-voicebots": {
    client: "Enterprise Customer Care & Telecom",
    year: "2026",
    services: ["Conversational AI", "Voicebot Development", "Global Multilingual NLU", "Omnichannel Integration"],
    overview:
      "An enterprise-grade conversational AI suite engineered to handle high-concurrency customer enquiries across phone lines, web chat, and WhatsApp Business API.",
    challenge:
      "Peak season support queues overwhelmed human support desks, resulting in 15+ minute wait times and inconsistent multilingual customer service.",
    solution:
      "Trained and deployed neural voicebots and generative chat assistants with real-time speech recognition, automated ticket resolution, and seamless human agent handoffs.",
    impact: [
      "86% First-contact automated resolution rate",
      "Sub-1.2s Average neural voice response latency",
      "Fluid real-time switching across multiple global languages",
    ],
    techStack: ["Python", "FastAPI", "Speech-to-Text NLU", "LangChain", "WebRTC", "WhatsApp API"],
  },
  "price-hunting-engine": {
    client: "Middle East E-Commerce Marketplace",
    year: "2025",
    services: ["Price Hunting Algorithm", "High-Scale Web Scraper", "Dynamic Repricing", "Market Intelligence"],
    overview:
      "An automated price monitoring and competitive intelligence platform scraping competitor portals at scale to dynamically optimize retail margins.",
    challenge:
      "Manual price audits across dozens of e-commerce platforms took days, leaving retailers vulnerable to undercutting and lost market share.",
    solution:
      "Built a distributed crawler cluster capable of scraping over 8 million product pages daily with automatic proxy rotation, anti-bot handling, and instant repricing APIs.",
    impact: [
      "8.5M+ Daily product prices tracked dynamically",
      "+22% Improvement in average retailer profit margin",
      "Sub-minute price fluctuation alert generation",
    ],
    techStack: ["Python / Scrapy", "Redis Queue", "Elasticsearch", "Next.js Dashboard", "Go Workers"],
  },
  "blockchain-asset-tokenization": {
    client: "Dubai Real Estate & Asset Consortium",
    year: "2026",
    services: ["Asset Tokenization", "Smart Contracts", "Crypto Wallet Integration", "dApp Engineering"],
    overview:
      "A regulated real-world asset (RWA) tokenization platform enabling fractional ownership of high-value commercial real estate and commodities.",
    challenge:
      "High entry barriers and multi-week settlement times for commercial real estate limited liquidity and international investor participation.",
    solution:
      "Built legally compliant ERC-3643 / Hyperledger security token contracts, investor onboarding with automated KYC/AML, and an institutional custodial wallet.",
    impact: [
      "$180M+ In tokenized real estate assets issued",
      "Instant cross-border investor settlement",
      "Zero smart-contract vulnerabilities verified across 3 audits",
    ],
    techStack: ["Solidity", "Hyperledger Fabric", "Next.js", "ethers.js", "Hardhat", "PostgreSQL"],
  },
  "remote-workforce-management": {
    client: "Global IT Consulting & Distributed Teams",
    year: "2025",
    services: ["RWM Platform", "Productivity Telemetry", "Process Automation", "Enterprise Portals"],
    overview:
      "Unified digital workspace designed to coordinate cross-border remote teams, track project deliverables, and automate administrative workflows.",
    challenge:
      "Fragmented messaging apps, disconnected Jira boards, and manual payroll calculations caused management opacity and billing errors.",
    solution:
      "Architected an enterprise operations portal with role-based access, automated sprint hour verification, real-time activity metrics, and international invoicing.",
    impact: [
      "3,500+ Remote engineers and contractors managed daily",
      "70% Reduction in monthly billing and payroll disputes",
      "Unified dashboard replacing 6 disparate SaaS tools",
    ],
    techStack: ["Next.js", "TypeScript", "Node.js", "GraphQL", "PostgreSQL", "AWS ECS"],
  },
  "marble-tile-stone": {
    client: "Marble Tile & Stone Ltd.",
    year: "2025",
    services: ["E-Commerce", "3D Room Visualizer", "UI/UX Design", "Custom CMS"],
    overview:
      "Marble Tile & Stone needed a high-performance digital showroom capable of showcasing high-resolution stone textures and real-time 3D room visualization for interior architects.",
    challenge:
      "Traditional stone sampling requires long shipping turnarounds, causing friction in architectural spec approvals. The client needed an immersive digital alternative.",
    solution:
      "We designed and built a fast Next.js e-commerce application integrated with a WebGL room visualizer, allowing customers to preview marble patterns on floors and walls instantly.",
    impact: [
      "+142% Increase in architectural sample requests",
      "3.4x Faster contract closing cycle for commercial clients",
      "99.8% System uptime under heavy international traffic",
    ],
    techStack: ["Next.js", "TypeScript", "Three.js / WebGL", "Tailwind CSS", "Shopify Storefront API", "Vercel"],
  },
  "careflow-health": {
    client: "CareFlow Health Systems",
    year: "2025",
    services: ["Mobile App Development", "Telehealth", "HIPAA Compliance", "Doctor Portal"],
    overview:
      "CareFlow provides continuous care management and digital patient encounters for multi-specialty healthcare networks.",
    challenge:
      "High patient drop-off during appointment scheduling and delayed access to lab diagnostics led to operational overhead.",
    solution:
      "Built a native iOS and Android application paired with a real-time doctor portal, supporting video consultations, automated prescription notifications, and instant lab report downloads.",
    impact: [
      "250,000+ Active monthly patient users",
      "68% Reduction in clinic phone queue volume",
      "4.9/5 Rating on Apple App Store & Google Play",
    ],
    techStack: ["React Native", "TypeScript", "Node.js", "GraphQL", "WebRTC Telehealth", "PostgreSQL", "HIPAA Vault"],
  },
  "neuraldesk-ai": {
    client: "NeuralDesk Technologies",
    year: "2026",
    services: ["Conversational AI", "LLM Fine-Tuning", "Document Intelligence", "Helpdesk Integration"],
    overview:
      "An enterprise AI platform designed to ingest millions of internal technical documents and automate complex customer enquiry resolution.",
    challenge:
      "Customer support agents spent up to 25 minutes per ticket locating obscure technical documentation across legacy databases.",
    solution:
      "Implemented a RAG (Retrieval-Augmented Generation) pipeline powered by fine-tuned LLMs, integrating seamlessly into Zendesk, WhatsApp Business, and internal Slack channels.",
    impact: [
      "84% First-contact automated resolution rate",
      "Sub-2 second average AI response latency",
      "$1.2M Annual operational savings in support escalation costs",
    ],
    techStack: ["Python", "PyTorch", "LangChain / LlamaIndex", "Vector Database (Pinecone)", "FastAPI", "Next.js Admin UI"],
  },
  "aerologistics-cloud": {
    client: "AeroLogistics Global Inc.",
    year: "2025",
    services: ["Cloud Architecture", "IoT Tracking", "Supply Chain Portal", "DevOps"],
    overview:
      "A global freight tracking portal connecting air, maritime, and land transit data into a live telemetry dashboard for international cargo shippers.",
    challenge:
      "Data silos across regional customs authorities caused unexpected transit delays and lack of cargo location visibility.",
    solution:
      "Engineered a cloud-native event-driven platform utilizing IoT satellite telemetry, automated customs documentation checks, and real-time delay predictive analytics.",
    impact: [
      "Over 1.4 Million cargo shipments tracked monthly",
      "45% Reduction in unexpected logistics port delays",
      "Real-time GPS accuracy within 15 meters globally",
    ],
    techStack: ["AWS Lambda & ECS", "Kafka Streaming", "React Dashboard", "Go Microservices", "Docker / Kubernetes"],
  },
  "solara-energy": {
    client: "Solara Clean Energy Co.",
    year: "2025",
    services: ["Web Application", "Smart Grid Analytics", "Conversion Rate Optimization"],
    overview:
      "A commercial solar estimation platform enabling facility managers to analyze roof solar density, ROI timelines, and clean energy storage capacity.",
    challenge:
      "Complex solar yield mathematics intimidated non-technical building owners, slowing down quote requests.",
    solution:
      "Created an intuitive interactive calculator leveraging high-res satellite imagery and automated sun exposure mapping to present clear financial proposals.",
    impact: [
      "3.1x Increase in qualified commercial solar leads",
      "Instant 60-second proposal generation for sales reps",
      "Featured in Clean Energy Design Quarterly",
    ],
    techStack: ["React", "TypeScript", "Google Solar API", "Tailwind CSS", "Vercel Enterprise"],
  },
  "pulsefit-coaching": {
    client: "PulseFit Fitness Labs",
    year: "2026",
    services: ["Mobile App Development", "Biometric Sync", "AI Motion Analysis"],
    overview:
      "A mobile coaching platform analyzing workout posture, heart-rate zones, and recovery metrics via wearable device sync.",
    challenge:
      "Users struggled to maintain consistent fitness routines without real-time form guidance during home workouts.",
    solution:
      "Integrated computer-vision posture checking with Apple Watch / HealthConnect data sync, delivering audio guidance during workouts.",
    impact: [
      "89% User retention after 90 days",
      "Over 500,000 completed workout sessions",
      "Best App Award Nominee in Health & Wellness",
    ],
    techStack: ["Swift / Kotlin", "TensorFlow Lite", "Apple HealthKit", "Node.js API", "Firebase"],
  },
  "vesper-timepieces": {
    client: "Vesper Horology Paris",
    year: "2025",
    services: ["3D WebGL Configurator", "Luxury E-Commerce", "Brand Strategy"],
    overview:
      "An ultra-luxury bespoke watch configurator allowing clients to customize timepiece bezels, movements, and leather straps in 3D.",
    challenge:
      "Bespoke watch customization relied on physical boutique visits, limiting international luxury buyer reach.",
    solution:
      "Built a photorealistic 3D WebGL watch visualizer with instant price calculations and private VIP concierge booking.",
    impact: [
      "€3.8M Direct digital sales in first 6 months",
      "Average session duration increased to 7m 40s",
      "Zero loading latency across mobile and desktop devices",
    ],
    techStack: ["Three.js", "WebGL", "Next.js App Router", "Stripe Connect", "Tailwind CSS"],
  },
  "fintech-sentinel": {
    client: "Sentinel Financial Group",
    year: "2026",
    services: ["Fraud Analytics", "AI Workflow Automation", "Compliance Dashboard"],
    overview:
      "An automated risk assessment and fraud detection platform monitoring high-frequency digital banking transactions.",
    challenge:
      "Manual compliance reviews caused processing delays for legitimate cross-border wire transfers.",
    solution:
      "Engineered an anomaly detection engine assessing risk factors in under 80 milliseconds, routing only high-risk flags to human auditors.",
    impact: [
      "99.4% Automated fraud detection precision",
      "92% Faster wire transfer approval time",
      "Compliant with SOC2 Type II & GDPR standards",
    ],
    techStack: ["Python", "FastAPI", "React Admin", "PostgreSQL", "Redis", "Docker"],
  },
  "kratos-cybervision": {
    client: "Kratos Security Corp",
    year: "2026",
    services: ["Threat Intelligence", "Cloud Platform", "Telemetry Dashboard"],
    overview:
      "A cloud-native threat intelligence dashboard monitoring multi-cloud infrastructure for real-time vulnerability mitigation.",
    challenge:
      "DevOps teams were overwhelmed by thousands of false-positive security alerts across AWS and Azure clusters.",
    solution:
      "Deployed an intelligent telemetry aggregator that prioritizes critical vulnerabilities and automates patch deployment scripts.",
    impact: [
      "94% Decrease in false-positive security alerts",
      "Average threat remediation time reduced from 4 hours to 3 minutes",
      "Monitors over 50,000 active cloud containers",
    ],
    techStack: ["Go", "React", "AWS GuardDuty", "Kubernetes", "Tailwind CSS", "Grafana API"],
  },
  "nexus-design-engine": {
    client: "Nexus Enterprise Systems",
    year: "2026",
    services: ["Design System", "Component Engine", "Tokens", "Storybook"],
    overview:
      "A scalable enterprise design system and headless component architecture powering multi-brand digital products.",
    challenge:
      "Fragmented UI codebases and styling inconsistencies across 12 distributed squads caused slow release cycles.",
    solution:
      "Engineered a unified design token engine and 200+ accessible React components with automated regression testing and interactive visual docs.",
    impact: [
      "60% Faster sprint feature delivery velocity",
      "Zero accessibility violations across product lines",
      "Unified design language across web and mobile surfaces",
    ],
    techStack: ["React", "TypeScript", "Tailwind CSS", "Storybook", "Turborepo", "Vite"],
  },
};

export const WORK_PROJECTS: WorkProject[] = [
  {
    id: "sillage-luxury-perfumery",
    category: "Websites",
    title: "SIGNATURE by Sillage d'Orient",
    description: "High-elegance French Haute Parfumerie digital flagship engineered for luxury fragrance discovery, featuring bespoke olfactory collections, seamless GCC & international checkout, and sub-second edge performance.",
    image: "/assets/images/works/sillage-campaign-hero.png",
    outerImage: "/assets/images/works/sillage-campaign-hero.png",
    innerImage: "/assets/images/works/sillage-showcase.png",
    gallery: [
      "/assets/images/works/sillage-campaign-hero.png",
      "/assets/images/works/sillage-hero.png",
      "/assets/images/works/sillage-showcase.png",
      "/assets/images/works/sillage-collection.png",
    ],
    year: "2025",
    services: ["French Haute Parfumerie", "Luxury E-Commerce", "Olfactory Notes Discovery", "Edge Caching"],
    liveUrl: "https://sillagedorient.com/",
  },
  {
    id: "elixir-luxury-perfumery",
    category: "Websites",
    title: "Elixir Beauty: Luxury Artistic Fragrances",
    description: "Dubai's premier luxury fragrance boutique digital flagship ('Where Scent Meets Art'), showcasing curated artistic flacons (Roja Parfums, Amouage, Nishane, Rosendo Mateu), personalized gift-wrapping, UAE instant delivery, and seamless Tabby / Apple Pay checkout.",
    image: "/assets/images/works/elixir-campaign-hero.png",
    outerImage: "/assets/images/works/elixir-campaign-hero.png",
    innerImage: "/assets/images/works/elixir-showcase.png",
    gallery: [
      "/assets/images/works/elixir-campaign-hero.png",
      "/assets/images/works/elixir-hero.png",
      "/assets/images/works/elixir-showcase.png",
      "/assets/images/works/elixir-collection.png",
      "/assets/images/works/elixir-bestsellers.png",
      "/assets/images/works/elixir-curation.png",
    ],
    year: "2025",
    services: ["Luxury E-Commerce", "Niche Fragrance Discovery", "UAE Delivery & Tabby", "Shopify Plus / Next.js"],
    liveUrl: "https://www.elixirbeauty.com/",
  },
  {
    id: "zaria-fabric-house",
    category: "Websites",
    title: "Zaria: Fine Fabrics & Ready-to-Wear",
    description: "Digital flagship for Zaria, a design-led UAE fabric house: premium fabrics by the metre, ready-to-wear abayas, jalabiyas and sheilas designed and made in Dubai, and a bespoke 'Design Your Look' tailoring service.",
    image: "/assets/images/works/zaria-campaign-hero.jpg",
    outerImage: "/assets/images/works/zaria-campaign-hero.jpg",
    innerImage: "/assets/images/works/zaria-showcase.jpg",
    gallery: [
      "/assets/images/works/zaria-campaign-hero.jpg",
      "/assets/images/works/zaria-hero.jpg",
      "/assets/images/works/zaria-showcase.jpg",
      "/assets/images/works/zaria-atelier.jpg",
      "/assets/images/works/zaria-design-your-look.jpg",
      "/assets/images/works/zaria-scent.jpg",
    ],
    year: "2026",
    services: ["Luxury Fashion E-Commerce", "Fabric by the Metre", "Bespoke Tailoring", "Shopify"],
    liveUrl: "https://zaria.ae/",
  },
  {
    id: "cbox-entertainment-platform",
    category: "Mobile Apps & Portals",
    title: "C-Box App: Entertainment & Streaming Platform",
    description: "All-in-one digital entertainment platform uniting Films, Shows, Music, Reels, Live Radio, and interactive Ticket & Vote experiences with Free and Pro tiers.",
    image: "/assets/images/works/cbox-app-showcase.jpg",
    outerImage: "/assets/images/works/cbox-app-showcase.jpg",
    innerImage: "/assets/images/works/cbox-app-showcase.jpg",
    gallery: ["/assets/images/works/cbox-app-showcase.jpg"],
    year: "2026",
    services: ["OTT Streaming", "Films & Live Radio", "Ticketing & Voting", "Next.js"],
    liveUrl: "https://cboxapp.com/",
  },
  {
    id: "pipette-baby-uae",
    category: "Websites",
    title: "Pipette Baby UAE: Clean Baby Skincare",
    description: "Localized UAE e-commerce storefront for dermatologist-tested, sugarcane-derived squalane baby skincare essentials with clean ingredient storytelling.",
    image: "/assets/images/works/pipette-baby-uae-centered.webp",
    outerImage: "/assets/images/works/pipette-baby-uae-centered.webp",
    innerImage: "/assets/images/works/pipette-baby-uae-centered.webp",
    gallery: [
      "/assets/images/works/pipette-baby-uae-centered.webp",
      "/assets/images/works/pipette-baby-uae-collection.webp",
    ],
    year: "2026",
    services: ["Clean Skincare E-Commerce", "UAE Storefront", "Mobile UX", "Edge CDN"],
    liveUrl: "https://www.pipettebaby.ae/",
  },
  {
    id: "ramon-bejar-parfums",
    category: "Websites",
    title: "Ramón Béjar: Niche Perfumes from Barcelona",
    description: "Luxury Shopify flagship for Barcelona perfumer Ramón Béjar showcasing limited, numbered extraits de parfum across amber, oud, leather, and floral notes with GCC shipping.",
    image: "/assets/images/works/ramon-bejar-hero.webp",
    outerImage: "/assets/images/works/ramon-bejar-hero.webp",
    innerImage: "/assets/images/works/ramon-bejar-hero.webp",
    gallery: ["/assets/images/works/ramon-bejar-hero.webp"],
    year: "2025",
    services: ["Haute Parfumerie", "Shopify", "GCC Shipping", "Multi-Currency"],
    liveUrl: "https://ramonbejar.com/",
  },
  {
    id: "the-woods-collection",
    category: "Websites",
    title: "The Woods Collection: Niche French Perfumery",
    description: "Editorial digital flagship for The Woods Collection, showcasing molecule-free, nature-inspired French luxury fragrances crafted with natural extracts in Siena and France.",
    image: "/assets/images/works/the-woods-collection-hero.webp",
    outerImage: "/assets/images/works/the-woods-collection-hero.webp",
    innerImage: "/assets/images/works/the-woods-collection-hero.webp",
    gallery: ["/assets/images/works/the-woods-collection-hero.webp"],
    year: "2025",
    services: ["French Perfumery", "Editorial Web Flagship", "Next.js", "Cloudflare Edge"],
    liveUrl: "https://thewoodscollections.com/",
  },
  {
    id: "artisto-perfumes",
    category: "Websites",
    title: "Artisto Perfumes: Fabriqué en France",
    description: "Parisian artisanal fragrance storefront featuring the Alora Collection, La Collection Régale, olfactive family discovery, and luxury home diffusers and candles.",
    image: "/assets/images/works/artisto-perfumes-hero.jpg",
    outerImage: "/assets/images/works/artisto-perfumes-hero.jpg",
    innerImage: "/assets/images/works/artisto-perfumes-hero.jpg",
    gallery: ["/assets/images/works/artisto-perfumes-hero.jpg"],
    year: "2026",
    services: ["Artisanal Parfumerie", "Shopify", "Olfactive Discovery", "Luxury UX"],
    liveUrl: "https://artistoperfumes.com/",
  },
  {
    id: "extravaganza-beaute",
    category: "Websites",
    title: "Extravaganza Beaute: Paris & Middle East",
    description: "Digital flagship for Paris-founded luxury beauty and fragrance house Extravaganza Beaute, showcasing niche distribution, retail, and brand creation across the Middle East.",
    image: "/assets/images/works/extravaganza-beaute-hero.webp",
    outerImage: "/assets/images/works/extravaganza-beaute-hero.webp",
    innerImage: "/assets/images/works/extravaganza-beaute-hero.webp",
    gallery: ["/assets/images/works/extravaganza-beaute-hero.webp"],
    year: "2025",
    services: ["Niche Distribution", "Luxury Retail", "Brand Showcase", "Next.js"],
    liveUrl: "https://extravaganzabeaute.com/",
  },
  {
    id: "salas-art-perfumes",
    category: "Websites",
    title: "Salas Art Perfumes: Murano Glass Parfumerie",
    description: "Luxury artistic perfumery storefront showcasing signature fragrances crowned with hand-crafted Murano glass art pieces, refill bottles, and GCC/global shipping.",
    image: "/assets/images/works/salas-art-perfumes-hero.webp",
    outerImage: "/assets/images/works/salas-art-perfumes-hero.webp",
    innerImage: "/assets/images/works/salas-art-perfumes-hero.webp",
    gallery: ["/assets/images/works/salas-art-perfumes-hero.webp"],
    year: "2025",
    services: ["Artistic Parfumerie", "Shopify", "Refill System", "Global Checkout"],
    liveUrl: "https://salasartperfumes.com/",
  },
  {
    id: "cgt-tracker",
    category: "Mobile Apps & Portals",
    title: "CGT Tracker: Solar Power Management App",
    description: "Flutter mobile app for Clean Grid Technology commercial solar clients to monitor live solar production, generator load, multi-site plants, and CO2 savings.",
    image: "/assets/images/works/cgt-tracker-showcase.webp",
    outerImage: "/assets/images/works/cgt-tracker-showcase.webp",
    innerImage: "/assets/images/works/cgt-tracker-showcase.webp",
    gallery: ["/assets/images/works/cgt-tracker-showcase.webp"],
    year: "2026",
    services: ["Flutter", "Solar Telemetry", "Multi-Site Monitoring", "Google Play"],
    liveUrl: "https://play.google.com/store/apps/details?id=com.cgttracker.app&hl=en_IN&pli=1",
  },
  {
    id: "pioneer-ready-mix",
    category: "Websites",
    title: "Pioneer Ready Mix: UAE Concrete & R&D Platform",
    description: "Corporate web platform for UAE ready-mix concrete leader Pioneer Ready Mix, showcasing 21 batching plants across Abu Dhabi & Dubai, 5N to 120N mixes, and landmark projects.",
    image: "/assets/images/works/pioneer-rm-showcase.webp",
    outerImage: "/assets/images/works/pioneer-rm-showcase.webp",
    innerImage: "/assets/images/works/pioneer-rm-showcase.webp",
    gallery: [
      "/assets/images/works/pioneer-rm-showcase.webp",
      "/assets/images/works/pioneer-rm-projects.webp",
    ],
    year: "2025",
    services: ["Corporate Website", "Industrial Solutions", "Plant Network", "UAE"],
    liveUrl: "https://pioneerrm.ae/",
  },
  {
    id: "mount-meru-technical-services",
    category: "Websites",
    title: "Mount Meru Technical Services LLC",
    description: "Corporate web platform for Dubai-based MEP contractor Mount Meru Technical Services LLC, showcasing HVAC, electrical, plumbing, and fire fighting engineering solutions across the UAE.",
    image: "/assets/images/works/mount-meru.jpg",
    outerImage: "/assets/images/works/mount-meru.jpg",
    innerImage: "/assets/images/works/mount-meru.jpg",
    gallery: ["/assets/images/works/mount-meru.jpg"],
    year: "2026",
    services: ["Prostack", "Corporate Website", "MEP Engineering", "Dubai, UAE"],
    liveUrl: "https://mount-meru.2-24-130-10.sslip.io",
  },
  {
    id: "ai-mobility-platform",
    category: "AI & Automation",
    title: "AI Mobility & Connected Parking Intelligence",
    description: "Connected vehicle navigation, sensor telemetry, and AI-driven automated parking space allocation for modern smart cities.",
    image: "https://images.unsplash.com/photo-1506521781263-d8422e82f27a?q=80&w=1200&auto=format&fit=crop",
    year: "2026",
    services: ["AI Mobility Intelligence", "Computer Vision Parking", "IoT Telemetry"],
  },
  {
    id: "healthcare-bigdata-platform",
    category: "Cloud & Platforms",
    title: "Healthcare Big Data & Hospital Analytics",
    description: "High-throughput data engineering pipeline and predictive analytics for hospital networks and cardiovascular clinical decision support.",
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=1600&auto=format&fit=crop",
    year: "2025",
    services: ["Big Data Engineering", "Hospital Data Lake", "Cardiovascular AI"],
  },
  {
    id: "conversational-ai-voicebots",
    hidden: true,
    category: "AI & Automation",
    title: "Conversational AI & Multilingual Voicebots",
    description: "Enterprise conversational voicebots automating customer care across web, phone, and WhatsApp across global languages.",
    image: "https://images.unsplash.com/photo-1590650516494-0c8e4a4dd67e?q=80&w=1600&auto=format&fit=crop",
    year: "2026",
    services: ["Conversational AI", "Voicebot Development", "Global Multilingual NLU"],
  },
  {
    id: "price-hunting-engine",
    hidden: true,
    category: "Websites",
    title: "Dynamic Price Hunting & Scraping Engine",
    description: "Distributed market crawler monitoring millions of product listings, competitor reviews, ratings, and delivery terms in real time.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1600&auto=format&fit=crop",
    year: "2025",
    services: ["Price Hunting Algorithm", "High-Scale Web Scraper", "Dynamic Repricing"],
  },
  {
    id: "blockchain-asset-tokenization",
    hidden: true,
    category: "Cloud & Platforms",
    title: "Blockchain Real Estate & Asset Tokenization",
    description: "Regulated real-world asset (RWA) tokenization platform enabling fractional ownership of high-value commercial real estate and commodities.",
    image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?q=80&w=1600&auto=format&fit=crop",
    year: "2026",
    services: ["Asset Tokenization", "Smart Contracts", "Crypto Wallet"],
  },
  {
    id: "remote-workforce-management",
    hidden: true,
    category: "Mobile Apps & Portals",
    title: "Remote Workforce Management (RWM) Platform",
    description: "End-to-end management platform for distributed teams, integrating communications, automated workflow tracking, compliance, and productivity telemetry.",
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1600&auto=format&fit=crop",
    year: "2025",
    services: ["RWM Platform", "Productivity Telemetry", "Process Automation"],
  },
  {
    id: "marble-tile-stone",
    hidden: true,
    category: "Websites",
    title: "Marble Tile & Stone",
    description: "High-performance digital showroom and interactive 3D WebGL room visualizer engineered for architect and consumer spec approvals.",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1600&auto=format&fit=crop",
    year: "2025",
    services: ["E-Commerce", "3D WebGL", "Custom CMS"],
  },
  {
    id: "careflow-health",
    hidden: true,
    category: "Mobile Apps & Portals",
    title: "CareFlow Health Systems",
    description: "Multi-specialty patient portal and telehealth mobile application streamlining clinician workflows, appointments, and lab diagnostics.",
    image: "https://images.unsplash.com/photo-1584982751601-97dcc096659c?q=80&w=1600&auto=format&fit=crop",
    year: "2025",
    services: ["iOS & Android", "Telehealth", "HIPAA Vault"],
  },
  {
    id: "neuraldesk-ai",
    hidden: true,
    category: "AI & Automation",
    title: "NeuralDesk AI Enterprise Assistant",
    description: "Enterprise RAG document intelligence pipeline and fine-tuned LLM assistant connected directly into customer helpdesk operations.",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=1600&auto=format&fit=crop",
    year: "2026",
    services: ["Conversational AI", "RAG Pipeline", "FastAPI"],
  },
  {
    id: "aerologistics-cloud",
    hidden: true,
    category: "Cloud & Platforms",
    title: "AeroLogistics Global Cloud",
    description: "Cloud-native event-driven telemetry platform utilizing satellite IoT tracking and automated customs compliance across international ports.",
    image: "https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?q=80&w=1600&auto=format&fit=crop",
    year: "2025",
    services: ["Cloud Telemetry", "Kafka", "AWS Microservices"],
  },
  {
    id: "solara-energy",
    hidden: true,
    category: "Websites",
    title: "Solara Smart Grid",
    description: "Clean energy analytics platform and commercial solar calculator leveraging high-res satellite exposure data to drive adoption.",
    image: "https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?q=80&w=1600&auto=format&fit=crop",
    year: "2025",
    services: ["Analytics", "Google Solar API", "Next.js"],
  },
  {
    id: "pulsefit-coaching",
    hidden: true,
    category: "Mobile Apps & Portals",
    title: "PulseFit AI Coach",
    description: "Computer-vision biomechanical posture analyzer and personalized training mobile app with Apple Watch & HealthKit sync.",
    image: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=1600&auto=format&fit=crop",
    year: "2026",
    services: ["Mobile App", "TensorFlow Lite", "Biometrics"],
  },
  {
    id: "vesper-timepieces",
    hidden: true,
    category: "Websites",
    title: "Vesper Luxury Watches",
    description: "Bespoke 3D timepiece configurator allowing international luxury collectors to customize bezels, movements, and leather straps in real time.",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1600&auto=format&fit=crop",
    year: "2025",
    services: ["3D Configurator", "WebGL", "Stripe Connect"],
  },
  {
    id: "fintech-sentinel",
    hidden: true,
    category: "AI & Automation",
    title: "FinTech Sentinel",
    description: "High-frequency banking fraud anomaly detection engine assessing risk patterns in under 80ms with SOC2 automated compliance.",
    image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=1600&auto=format&fit=crop",
    year: "2026",
    services: ["Fraud Analytics", "Python", "PostgreSQL"],
  },
  {
    id: "kratos-cybervision",
    hidden: true,
    category: "Cloud & Platforms",
    title: "Kratos CyberVision",
    description: "Multi-cloud telemetry dashboard prioritizing critical infrastructure vulnerabilities and automating remediation scripts across AWS & Azure.",
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=1600&auto=format&fit=crop",
    year: "2026",
    services: ["DevOps", "Kubernetes", "AWS GuardDuty"],
  },
  {
    id: "nexus-design-engine",
    hidden: true,
    category: "Websites",
    title: "Nexus Design Engine",
    description: "Unified token architecture and component ecosystem enabling rapid, accessible UI engineering across multi-product squads.",
    image: "https://images.unsplash.com/photo-1551434678-e076c223a692?q=80&w=1600&auto=format&fit=crop",
    year: "2026",
    services: ["Design System", "TypeScript", "Storybook"],
  },
];

export const WORK_CATEGORIES = [
  "All",
  "Websites",
  "Mobile Apps & Portals",
  "AI & Automation",
  "Cloud & Platforms",
] as const;


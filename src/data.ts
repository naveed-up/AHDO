import { Service, Industry, TrainingProgram, Insight, AuditReport, Certificate } from "./types";

export const SERVICES: Service[] = [
  {
    id: "fsh",
    title: "FS&H – Food Safety and Hygiene",
    shortDescription: "Integrated Food & Water Hygiene Solutions. Audit reports rich in statistics, legionella protocols, layout designs, and infection control.",
    description: "Our Food Safety & Hygiene division is highly recognized for thorough, non-biased audits, detailed scoring, and actionable reports. We consult on establishing robust Food Safety Management Systems (FSMS) to mitigate cross-contamination and enhance customer safety.",
    iconName: "ShieldCheck",
    category: "Safety",
    details: [
      "Food Premise Design & Layout: Guarantee smooth, one-way workflow protecting high-risk food against cross-contamination.",
      "Auditing: Rich scoring systems covering Hygienic Practices, Cleaning, Maintenance, Section-specific scores, and Microbiological analysis.",
      "Food Safety Consultation: Three phases (PRPs & Awareness, On-Job/Off-Job Training, Validation/Review & Suppliers Audits).",
      "Legionella Protocol: Highly effective and efficient treatments against waterborne Legionella pneumophila in hotel cooling towers, pools, and spa water systems.",
      "Sampling & Laboratory Testing: ISO 17025 certified labs accredited by UKAS and EGAC ensuring 100% credible results.",
      "Food Poisoning Incident Investigation: Sourcing outbreaks scientifically to develop logical preventive actions.",
      "Sushi Safety Program: High-standard risk control program for restricted raw fish food products.",
      "Room Hygiene Audits: Room layout compliance, mini-bar temperature, public bathroom sanitation, and microbiological surface swabs.",
      "COVID-19 & Infection Prevention and Control: WHO-aligned gap analysis, action plans, 100% staff training, and monthly physical validation audits."
    ]
  },
  {
    id: "ada",
    title: "ADA – AHDO Development Academy",
    shortDescription: "International training gateway approved by Highfield UK & AUCL. Certifying professionals, government inspectors, and vulnerable groups.",
    description: "ADA is approved by international training bodies like Highfield International-UK and American University for Continuing Learning (AUCL). We qualify inspectors for national authorities, and deliver community-centered programs for Save the Children and Refuge Egypt.",
    iconName: "GraduationCap",
    category: "Training",
    details: [
      "Core food safety certifications (HACCP, ISO 22000, FSSC 22000, BRC, and IFS).",
      "Food Safety Culture, Occupational Health and Safety (OHS), and Nutrition programs.",
      "AHDO GHS (Genuine Hospitality Sector), Housekeeping foundation, and Housekeeping professional.",
      "Training of Trainers (TOT) and advanced Auditing/Inspection Techniques.",
      "Corporate soft skills: Sexual Harassment prevention, Professional Reporting, and Effective Communication Skills.",
      "My Language My Communication Tool: General English (Beginners to Advanced), IELTS Preparation, and English for Professionals (Hospitality/Accounting).",
      "Food & Beverage Technical Support Skills: Service Foundation, Intermediate, Advanced, and Professional standards.",
      "Social & NGO Vocational Partnerships: Over 200 refugees/vulnerable groups qualified annually with post-training job placement.",
      "Entrepreneurship qualifications supporting sustainable development goals."
    ]
  },
  {
    id: "ipm",
    title: "IPM – Integrated Pest Management",
    shortDescription: "Preventive pest management rather than just control. Adopting non-toxic / least-toxic pesticides and rigorous HACCP-based treatments.",
    description: "IPM adopts a modern pest management approach instead of simple chemical control. We use the most reliable, recent, and effective non-toxic/least-toxic equipment and certified eco-pesticides aligned with HACCP.",
    iconName: "Bug",
    category: "Safety",
    details: [
      "Systematic Monitoring: Active insect and rodent tracking with real-time inspection records.",
      "Record-Keeping: Verifiable digital logging of pest sightings and bait station checklists.",
      "Scientific Action Levels: Setting thresholds to trigger targeted treatments only when necessary.",
      "Exclusion & Prevention: Addressing structural gaps, entry points, and standing water risks.",
      "Tactics Criteria & Safety: Deploying non-toxic methods first and minimizing chemical exposure.",
      "HACCP-aligned ongoing evaluations to guarantee maximum treatment effectiveness."
    ]
  },
  {
    id: "css",
    title: "CSS – Cleaning Smart Solutions",
    shortDescription: "Smart solutions to eliminate clean-environment hazards. Deploying expert trained stewarding personnel and certified non-toxic chemicals.",
    description: "Unsatisfactorily clean food environments are serious hazards. CSS applies smart solutions, providing expert sanitation plans and highly trained teams to eliminate operational suffering from high staff turnover.",
    iconName: "Sparkles",
    category: "Safety",
    details: [
      "Establishment of detailed, custom kitchen and facility cleaning plans.",
      "Staffing Solutions: Supplying professional, well-trained, and stable stewarding personnel.",
      "Chemical Standards: Selection and dilution of reliable, high-performing non-toxic sanitizers.",
      "COVID-19 Full Disinfection: Whole building sanitation using state-of-the-art non-toxic equipment.",
      "Microbiological Swabbing: Validation of cleaning efficacy on food-contact surfaces."
    ]
  },
  {
    id: "ghs",
    title: "GHS – Genuine Hospitality Sector",
    shortDescription: "Hospitality soft skills, customer experience development, and premium Mystery Guest/Shopper auditing services.",
    description: "AHDO GHS helps hospitality businesses build remarkable team communication and customer service skills. We specialize in resolving difficult service situations and validating standards via silent evaluations.",
    iconName: "Smile",
    category: "Consulting",
    details: [
      "Mystery Guest / Shopper: Elite, silent inspections to evaluate quality and brand standard compliance.",
      "Customer Experience (CX) optimization and brand standard creation.",
      "Handling and tackling difficult guest situation smart training.",
      "Communication Skills training designed specifically for hotel front-office and F&B staff.",
      "Teamwork and employee engagement alignment to elevate international hospitality scoring."
    ]
  },
  {
    id: "mss",
    title: "MSS – Manufacturing Smart Solutions",
    shortDescription: "Integration of multi-system standards (HACCP, ISO, BRC, Global G.A.P) where safety and quality are not options.",
    description: "MSS provides seamless and efficient systems consultation to guarantee your plant meets domestic laws and international trade export requirements. We focus on end-to-end quality and occupational safety.",
    iconName: "Factory",
    category: "Consulting",
    details: [
      "Food Safety Management Systems (HACCP, ISO 22000, FSSC 22000, IFS, and BRC).",
      "Global G.A.P (Good Agricultural Practices) standard setup and pre-audit certification readiness.",
      "Quality Management Systems implementation (ISO 9001 compliance).",
      "Environmental Management Systems (ISO 14001 compliance).",
      "Occupational Health & Safety Management Systems (ISO 45001 setup).",
      "Manufacturing plant layout review and process engineering optimization."
    ]
  },
  {
    id: "aes",
    title: "AES – Agriculture, Environment & Sustainability",
    shortDescription: "Environmental impact (ESIA), carbon footprint ISO 14067, life cycle assessments, waste management, and GRI disclosures.",
    description: "AES offers wide-ranging experience in project development, environmental modeling, and sustainability consultations. We help corporations comply with environmental laws and capture climate resilience.",
    iconName: "Leaf",
    category: "Environmental",
    details: [
      "Environmental and Social Impact Assessment (ESIA) Studies.",
      "Environmental Registers, audits, and social due diligence.",
      "Biodiversity and Ecological Preservation Studies (Marine & Terrestrial).",
      "Environmental Measurements: Rigorous water, air quality, noise, and soil laboratory analyses.",
      "Air Dispersion & Noise Modeling: Computational simulations to predict pollution dispersion.",
      "Carbon Footprint of Products following ISO 14067:2018 Standards.",
      "Greenhouse Gases (GHG) Inventory & Life Cycle Assessment (LCA) Studies.",
      "GRI (Global Reporting Initiative) Sustainability Reporting & Disclosures.",
      "Environmental Management Systems aligned to ISO 14001:2015 Standards.",
      "Solid, Industrial, and Hazardous Waste Management solutions."
    ]
  },
  {
    id: "cert",
    title: "AHDO Certification Solutions",
    shortDescription: "Conformity verification in alliance with Swiss Approval, RoyalCert, PCI, Nexus, and IRCA-approved training.",
    description: "In close cooperation with prestigious global bodies, AHDO certifies and approves quality systems. We verify tourism sustainability, non-destructive testing, and hospitality excellence.",
    iconName: "Award",
    category: "Certification",
    details: [
      "Joint certifications in partnership with Swiss Approval International, RoyalCert, PCI, and Nexus.",
      "HSTAR 1 - Blue Service and Blue Service for Excellence hospitality certifications.",
      "Hotels Qualification, Inspection, and Certification.",
      "Lead Auditor Training (IRCA-Approved) courses.",
      "Tourism Sustainability certification to satisfy green travelers.",
      "Non-Destructive Testing (NDT), Specialised NDT, and Welding Inspection."
    ]
  },
  {
    id: "career-care",
    title: "AHDO – Career Care Services",
    shortDescription: "Corporate HR strategy alignment, recruitment, performance standard design, and employee relations.",
    description: "Career Care is your gateway to developing, implementing, and maintaining robust Human Resources strategies aligned to your corporate goals, ensuring full compliance with labor laws.",
    iconName: "Users",
    category: "Consulting",
    details: [
      "HR Strategy alignment with corporate business and development objectives.",
      "Recruitment & Executive Search: Sourcing and testing highly competent public health and hospitality calibers.",
      "Compensation Design: Professional salary planning, job descriptions, job bands, and job re-leveling.",
      "Employee Relations: Consulting on fair workplace issues, dispute resolution, and respectful exits.",
      "Training Department Strategic Alignment: Designing performance standards and on-job/off-job training.",
      "Comprehensive HR audits and review visits."
    ]
  },
  {
    id: "tankoil",
    title: "AHDO – Tankoil Solutions",
    shortDescription: "Independent Testing, calibration, stock monitoring, and cargo quantity/quality verification since 2002.",
    description: "TANKOIL GROUP is an International Independent Third Party Testing, Inspection, and Calibration Company. Backed by an Alexandria-based laboratory fully accredited under ISO 17025.",
    iconName: "Droplet",
    category: "Testing",
    details: [
      "Export & Import Trade security: Volumetric and weight determination of commodities.",
      "Fully Accredited ISO 17025 Lab in Alexandria (Mergim) and ISO 9001 certified operations.",
      "Qualified IFIA / EI Certified Staff of university graduate Chemists and Engineers.",
      "Petroleum, Lubricating oils, and Petrochemical chemical testing under ASTM, IP, BS, and ISO.",
      "Microbiological and chemical analysis of water, wastewater, grains, sugar, and fertilizers.",
      "State-of-the-art laboratory testing with guaranteed speed, accuracy, and flexibility."
    ]
  },
  {
    id: "creative",
    title: "AHDO – Creative Solutions",
    shortDescription: "Premium interior layout design, furniture designs, light systems, and smart home implementations.",
    description: "Creative is your success partner of choice for remarkable and unique integrated internal designing solutions from scratch. We combine high-quality execution with international ergonomic criteria.",
    iconName: "Palette",
    category: "Consulting",
    details: [
      "Integrated internal design solutions from scratch for corporate and premium commercial premises.",
      "Workflow-supportive internal layouts optimized for safety, durability, and cost-effectiveness.",
      "Custom furniture and lighting systems designed and certified to global hospitality standards.",
      "Smart Home and automated industrial environmental control designs.",
      "Full site supervision and delivery on rigid timelines under client quality assurance."
    ]
  }
];

export const INDUSTRIES: Industry[] = [
  {
    id: "food-mfg",
    name: "Food Manufacturing & Processing",
    description: "High-volume factories, sorting facilities, and packing houses requiring impeccable sanitation and compliance to unlock export markets.",
    iconName: "UtensilsCrossed",
    stats: "240+",
    statsLabel: "Factories Certified",
    challenges: [
      "Meticulous microbiological control and cross-contamination prevention.",
      "Rigorous food traceback and supplier verification.",
      "Achieving IFS, BRC, and ISO 22000 standards to satisfy strict global buyers."
    ]
  },
  {
    id: "hospitality",
    name: "Hospitality & Food Services",
    description: "Global hotels, premium resorts, and major restaurant chains seeking to safeguard guests and retain high brand prestige.",
    iconName: "Hotel",
    stats: "450+",
    statsLabel: "Hotels Audited",
    challenges: [
      "Guest room and bathroom microbiology control.",
      "Legionella risks in spa facilities and cooling towers.",
      "Mystery Guest evaluation and service standards validation."
    ]
  },
  {
    id: "healthcare",
    name: "Healthcare & Pharmaceuticals",
    description: "Hospitals, medical complexes, and cleanroom facilities demanding bulletproof infection prevention and control.",
    iconName: "Activity",
    stats: "15+",
    statsLabel: "Hospitals Partnered",
    challenges: [
      "Strict pathogens control and sterile processing validation.",
      "Staff protective training under CDC and WHO directives.",
      "Medical waste management compliance."
    ]
  },
  {
    id: "energy",
    name: "Energy, Oil & Gas",
    description: "Exploration sites, storage terminals, and refineries demanding independent third-party testing and calibration compliance.",
    iconName: "Zap",
    stats: "180M+",
    statsLabel: "Barrels Verified",
    challenges: [
      "Third-party calibration of storage systems and cargo ships.",
      "Meticulous chemical testing under ASTM and international oil standards.",
      "Rigorous on-site health, safety, and environmental auditing."
    ]
  },
  {
    id: "agriculture",
    name: "Agriculture & Sustainability",
    description: "Farms, exporters, and sustainability managers aligning with global climate limits and carbon footprint metrics.",
    iconName: "Trees",
    stats: "1.2M",
    statsLabel: "Tons Carbon Tracked",
    challenges: [
      "Life cycle assessments for agricultural output and exports.",
      "Greenhouse gas audits and environmental registers.",
      "Aligning with Global G.A.P and GRI disclosure regulations."
    ]
  }
];

export const TRAINING_PROGRAMS: TrainingProgram[] = [
  {
    id: "fsm-haccp",
    title: "Food Safety Management Systems (HACCP, ISO 22000, FSSC 22000, BRC, IFS)",
    code: "ADA-FSM-01",
    category: "Food Safety",
    duration: "3 to 5 Days",
    approvedBy: ["Highfield International-UK", "RoyalCert", "ADA Approved"],
    audience: "Quality Directors, Plant Managers, Hygiene Officers, and regulatory inspectors.",
    description: "Comprehensive instruction covering HACCP risk assessment, hazard control, and standard updates for high-risk export packing and processing facilities."
  },
  {
    id: "tot-auditing",
    title: "Training of the Trainer (TOT) & Auditing/Inspection Techniques",
    code: "ADA-TOT-02",
    category: "Professional Skills",
    duration: "5 Days (IRCA Approved Standard)",
    approvedBy: ["IRCA", "American University for Continuing Learning - AUCL"],
    audience: "In-house training leads, public health inspectors, and safety advisors.",
    description: "Master pedagogy, communication frameworks, and standard auditing checklists to execute compliant, unbiased inspectoral evaluations."
  },
  {
    id: "ghs-standards",
    title: "Genuine Hospitality Support Skills (F&B Brand Standards & Housekeeping)",
    code: "ADA-GHS-03",
    category: "Genuine Hospitality",
    duration: "4 Days",
    approvedBy: ["AHDO GHS", "AUCL Approved"],
    audience: "Food & Beverage heads, service staff, and executive housekeepers.",
    description: "Covers Service Foundation, Intermediate, and Advanced tiers, together with Housekeeping Professional standards and Mystery Guest evaluation readiness."
  },
  {
    id: "language-professionals",
    title: "My Language My Communication Tool: English for Hospitality & IELTS",
    code: "ADA-LANG-04",
    category: "Communication",
    duration: "Custom (4 to 12 Weeks)",
    approvedBy: ["AUCL Approved", "ADA Academy"],
    audience: "Hospitality staff, professional accountants, and international career aspirants.",
    description: "Specialized language coaching spanning general English, IELTS preparation, English for accounting, and Arabic courses for foreign corporate leads."
  },
  {
    id: "sustainability-gri",
    title: "Agriculture, Environment & GRI-Aligned Sustainability Disclosures",
    code: "ADA-AES-05",
    category: "Sustainability",
    duration: "3 Days",
    approvedBy: ["AHDO AES", "GRI Standards Aligned"],
    audience: "Environmental engineers, compliance specialists, and CSR project directors.",
    description: "Provides actionable guidelines on Carbon Footprint of Products (ISO 14067), Greenhouse Gases Inventory, and GRI-standard reporting models."
  },
  {
    id: "refugee-vocational",
    title: "NGO & Community Vocational Qualification Program",
    code: "ADA-NGO-06",
    category: "Social Development",
    duration: "15 Days",
    approvedBy: ["Save The Children Partnership", "Refuge Egypt Alliance", "ADA Approved"],
    audience: "Refugees and most vulnerable community groups seeking decent careers.",
    description: "Practical technical training in food prep, hygiene culture, soft skills, and entrepreneurship, backed by guaranteed job placement support."
  }
];

export const INSIGHTS: Insight[] = [
  {
    id: "gri-2026",
    title: "The Shift to Mandatory GRI Sustainability Disclosures in MENA",
    summary: "As regional regulations align with climate action limits, AHDO AES explores the major steps corporate entities must take for environmental transparency.",
    category: "Sustainability",
    date: "June 15, 2026",
    readTime: "6 min read",
    imageUrl: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: "haccp-evolution",
    title: "Modernizing Food Premise Layouts for Post-COVID Biosafety",
    summary: "How structural changes like mandatory one-way corridors and contactless hygiene stations are fundamentally reshaping food processing and hospitality facilities.",
    category: "Food Safety",
    date: "May 28, 2026",
    readTime: "8 min read",
    imageUrl: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: "tankoil-calibration",
    title: "The Crucial Role of ISO 17025 in Refinery Flow Calibration",
    summary: "Tankoil laboratory insights details the direct financial impact of volumetric calibration errors on bulk petroleum shipments.",
    category: "Industrial Testing",
    date: "April 11, 2026",
    readTime: "5 min read",
    imageUrl: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=800&auto=format&fit=crop"
  }
];

export const MOCK_AUDITS: AuditReport[] = [
  {
    id: "AUD-88219-A",
    facilityName: "Grand Oasis Luxury Resort - Main Kitchen",
    auditDate: "2026-06-18",
    auditorName: "Dr. Mamdouh Issa, Senior Food Safety Auditor",
    status: "Passed",
    scores: {
      hygienicPractices: 94,
      cleaning: 89,
      maintenance: 91,
      overall: 91.3
    },
    deviations: [
      "Mini-bar fridge temperature at 6°C (slightly above recommended 4°C). Corrected during audit.",
      "Slight layout compromise in dry store entrance. Recommended one-way barrier reinforcement."
    ],
    recommendations: [
      "Ensure all raw proteins remain fully segregated in the custom prep counter.",
      "Conduct a follow-up room hygiene swab test on furniture handles within 30 days."
    ]
  },
  {
    id: "AUD-49110-B",
    facilityName: "Al-Ahram Food Processing Facility - Line C",
    auditDate: "2026-05-24",
    auditorName: "Eng. Ramy Hegazi, Lead Manufacturing Inspector",
    status: "Conditional",
    scores: {
      hygienicPractices: 82,
      cleaning: 76,
      maintenance: 85,
      overall: 81.0
    },
    deviations: [
      "Cleaning team turnover has introduced inconsistent disinfection logs.",
      "Pest barrier at loading bay dock 4 was slightly compromised due to torn rubber strip."
    ],
    recommendations: [
      "Deploy AHDO CSS (Cleaning Smart Solutions) specialized team for a 2-day on-the-job staff training.",
      "Replace rubber stripping on dock 4 seal immediately to align with IPM procedures.",
      "Schedule immediate follow-up audit within 14 business days."
    ]
  },
  {
    id: "AUD-33012-C",
    facilityName: "Alexandria Grain Silos - Terminal 2",
    auditDate: "2026-06-05",
    auditorName: "Dr. Yasser Mansour, Tankoil Inspection Lead",
    status: "Passed",
    scores: {
      hygienicPractices: 98,
      cleaning: 95,
      maintenance: 94,
      overall: 95.7
    },
    deviations: [
      "No critical microbiological or chemical deviations identified."
    ],
    recommendations: [
      "Maintain existing calibration cycles for moisture and protein infrared sensors.",
      "Verify the next cargo shipment certificates using the AHDO Online Verifier."
    ]
  }
];

export const MOCK_CERTIFICATES: Certificate[] = [
  {
    id: "CERT-ISO-22000-8801",
    companyName: "Al-Safir Food Packing Co.",
    standard: "ISO 22000:2018 (Food Safety Management Systems)",
    issuedDate: "2024-08-12",
    expiryDate: "2027-08-11",
    status: "Active",
    scope: "Sorting, grading, packaging, and dispatch of fresh citrus fruits, potatoes, and onions for international export."
  },
  {
    id: "CERT-ISO-14001-3290",
    companyName: "Delta Chemical Industries",
    standard: "ISO 14001:2015 (Environmental Management Systems)",
    issuedDate: "2025-01-20",
    expiryDate: "2028-01-19",
    status: "Active",
    scope: "Manufacture and blending of industrial detergents, disinfectants, and eco-safe agricultural pest control pesticides."
  },
  {
    id: "CERT-HSTAR-4401",
    companyName: "Semiramis Intercontinental Hotel, Cairo",
    standard: "AHDO HSTAR 1 - Blue Service (Hospitality Excellence)",
    issuedDate: "2025-10-01",
    expiryDate: "2026-09-30",
    status: "Active",
    scope: "Premium luxury accommodation, kitchen food hygiene, spa facilities, legionella water safety protocol, and public rooms sanitation."
  },
  {
    id: "CERT-ISO-9001-1102",
    companyName: "Nile Petrochemicals Corp.",
    standard: "ISO 9001:2015 (Quality Management Systems)",
    issuedDate: "2023-11-15",
    expiryDate: "2026-11-14",
    status: "Active",
    scope: "Testing, calibration, cargo quantity determination, and stock monitoring services in petrochemical terminals."
  },
  {
    id: "CERT-ISO-22000-0921",
    companyName: "Yumamia Smart Kitchens",
    standard: "ISO 22000:2018 (Food Safety Management Systems)",
    issuedDate: "2022-04-10",
    expiryDate: "2025-04-09",
    status: "Expired",
    scope: "Cloud kitchen meal preparation, commercial catering, and urban home-delivery fulfillment centers."
  }
];

export const ACCREDITATIONS = [
  { name: "UKAS Product Certification", logoText: "UKAS", desc: "ISO 17065 accredited product testing" },
  { name: "Egyptian Standardization & Quality", logoText: "EOS", desc: "National standardization authority compliance" },
  { name: "DAkkS Accreditation", logoText: "DAkkS", desc: "German national accreditation body partnership" },
  { name: "JAS-ANZ Registry", logoText: "JAS-ANZ", desc: "Joint accreditation system of Australia & NZ" },
  { name: "Highfield UK Approved", logoText: "Highfield", desc: "International compliance academy awarding body" },
  { name: "OSHA Safety Standard", logoText: "OSHA", desc: "Occupational Health & Safety Administration guidelines" }
];

export const CORE_VALUES = [
  {
    title: "Act with Reliability",
    desc: "Acting with honesty and honor without compromising the truth.",
    iconName: "ShieldCheck"
  },
  {
    title: "Drive for Excellence",
    desc: "Holding people accountable for the highest standards of performance.",
    iconName: "Trophy"
  },
  {
    title: "Keep Care",
    desc: "Showing consideration for one another; recognizing differences, needs and expectations.",
    iconName: "HeartHandshake"
  },
  {
    title: "Be Innovative",
    desc: "Challenging the status quo and featuring creative methods to anticipate changing needs.",
    iconName: "Lightbulb"
  },
  {
    title: "Build a Bridge",
    desc: "Embodying openness, communication and accountability to make it easier.",
    iconName: "Milestone"
  }
];

import { Project, TimelineEvent, Award, Leader, Testimonial, NewsItem } from "./types";

// High-end real estate image suggestions (curated premium layout visuals)
export const PREMIUM_IMAGES = {
  heroDrone: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&q=80&w=1600", // Gated villas
  timelineImg: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=800",
  leaderMD: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=600", // Elegant portrait
  leaderDir1: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=600",
  leaderDir2: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=600",
};

export const REAL_ESTATE_PROJECTS: Project[] = [
  {
    id: "ak-pc-prayagraj",
    name: "AK Dream City - Prayagraj Prime",
    state: "Uttar Pradesh",
    category: "Residential",
    status: "Ready to Registry",
    location: "Naini Outer Ring Corridor, Prayagraj",
    city: "Prayagraj",
    tagline: "The Zenith of Gated Layout Developments",
    description: "AK Dream City Prayagraj Prime is our flagship gated community layout. Spanning 120 lush acres near the Naini Bypass Expressway, this masterpiece features 100% boundary secure plotting with immediate registry & mutation, underground smart cabling, wider pitch roads, and beautiful green avenues.",
    droneImage: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1200", // Premium villa plots
    siteVideoUrl: "https://assets.mixkit.co/videos/preview/mixkit-top-aerial-view-of-some-houses-in-a-subdivision-41584-large.mp4",
    masterPlanUrl: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&q=80&w=800", // Blueprint vector look
    locationMapUrl: "https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=800", // Prayagraj high-growth corridor
    gallery: [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&q=80&w=800"
    ],
    amenities: [
      "Secure Gated Multi-Tier Entrance",
      "Immediate Mutation Guarantee",
      "40 Feet Super Wide Pitch Roads",
      "Smart Sewage & Water Recycling",
      "Children's Gold Play Park",
      "Dedicated Phase-3 Power Grid",
      "Aesthetic Jogging Tracks",
      "24/7 CCTV & Armed Patrolling"
    ],
    pricing: {
      sizeRange: "1,200 - 3,600 Sq. Ft.",
      priceRange: "₹18 Lakhs - ₹54 Lakhs",
      startingRange: 1800000,
      startingFromText: "₹1,500 / Sq. Ft.",
      emiStartsText: "₹14,200 / Month onwards"
    },
    investmentRoi: {
      expectedAppreciationYearlyPercent: 22.4,
      initialPlotValue: 1800000,
      possessionTimelineMonths: 0 // Immediate
    }
  },
  {
    id: "ak-rm-varanasi",
    name: "AK Royal Meadows - Varanasi Ring Road",
    state: "Uttar Pradesh",
    category: "Residential",
    status: "New Launch",
    location: "Varanasi-Babarpur Expressway Zone, Varanasi",
    city: "Varanasi",
    tagline: "Sacred Luxury Meets Modern Wealth Preservation",
    description: "AK Royal Meadows is an ultra-premium layout located strategically on the dual-lane Varanasi Ring Road. Positioned to appreciate with Varanasi's massive international tourism and infrastructure boom, this layout features bespoke landscape gardens and ready-to-construct plots.",
    droneImage: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=1200", 
    siteVideoUrl: "https://assets.mixkit.co/videos/preview/mixkit-architectural-video-of-a-luxury-holiday-villa-42173-large.mp4",
    masterPlanUrl: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&q=80&w=800",
    locationMapUrl: "https://images.unsplash.com/photo-1548345680-f5475ea5df84?auto=format&fit=crop&q=80&w=800",
    gallery: [
      "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?auto=format&fit=crop&q=80&w=800"
    ],
    amenities: [
      "Royal Grand Welcome Archway",
      "Gourmet Resident Club House",
      "33 Feet Interlocking Roads",
      "LED Dynamic Street Lights",
      "100% Legal RERA Clearance",
      "Rainwater Harvesting Pits",
      "Underground Drainage System"
    ],
    pricing: {
      sizeRange: "1,500 - 4,000 Sq. Ft.",
      priceRange: "₹30 Lakhs - ₹80 Lakhs",
      startingRange: 3000000,
      startingFromText: "₹2,000 / Sq. Ft.",
      emiStartsText: "₹23,600 / Month onwards"
    },
    investmentRoi: {
      expectedAppreciationYearlyPercent: 26.8,
      initialPlotValue: 3000000,
      possessionTimelineMonths: 6 // 6 Months
    }
  },
  {
    id: "ak-sc-patna",
    name: "AK Dream City - Patna Smart Central",
    state: "Bihar",
    category: "Commercial",
    status: "Under Development",
    location: "Bihta Expressway Expansion Hub, Patna",
    city: "Patna",
    tagline: "Unseating Bihar's Commercial Horizons",
    description: "Strategically located at Bihar's primary industrial development pivot—Bihta, Patna. This premium commercial development layout represents an institutional investment opportunity. Ready with smart utilities and heavy commercial vehicle pitch roads, this is built for major brands, hotels, and upscale warehouses.",
    droneImage: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1200", // Commercial/plots scale
    siteVideoUrl: "https://assets.mixkit.co/videos/preview/mixkit-futuristic-building-with-moving-elevators-44222-large.mp4",
    masterPlanUrl: "https://images.unsplash.com/photo-1581094719561-3965debc1fb9?auto=format&fit=crop&q=80&w=800",
    locationMapUrl: "https://images.unsplash.com/photo-1569336415962-a4bd9f69cd83?auto=format&fit=crop&q=80&w=800",
    gallery: [
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&q=80&w=800"
    ],
    amenities: [
      "Heavy Load Transiting 60ft Main Road",
      "Dedicated High-Tension Substation",
      "Advanced Fire Hydra Hydration",
      "Corporate Business Lounge",
      "Ready Commercial Clearances",
      "Fiber-Optic Gigabit Internet Backbone",
      "Vast Multi-Axle Vehicle Compound"
    ],
    pricing: {
      sizeRange: "3,000 - 10,000 Sq. Ft.",
      priceRange: "₹90 Lakhs - ₹3.0 Crore",
      startingRange: 9000000,
      startingFromText: "₹3,000 / Sq. Ft.",
      emiStartsText: "₹71,000 / Month onwards"
    },
    investmentRoi: {
      expectedAppreciationYearlyPercent: 31.5,
      initialPlotValue: 9000000,
      possessionTimelineMonths: 12 // Under active development
    }
  },
  {
    id: "ak-gp-gaya",
    name: "AK Golden Palms - Bodhgaya Elite Elite",
    state: "Bihar",
    category: "Residential",
    status: "Sold Out",
    location: "Main Temple Road Enclave, Bodhgaya",
    city: "Gaya",
    tagline: "Serenity Layout—Tranquil & Prosperous Heritage",
    description: "AK Golden Palms has fully merged Zen serenity with real estate gold in Bodhgaya, Bihar. Now 100% Sold Out, this beautiful community layout featured a network of palm-lined boulevards, a community meditation arena, RERA title registry, and immediate appreciation value.",
    droneImage: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=1200", 
    siteVideoUrl: "https://assets.mixkit.co/videos/preview/mixkit-cozy-living-room-with-modern-interior-design-43187-large.mp4",
    masterPlanUrl: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&q=80&w=800",
    locationMapUrl: "https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=800",
    gallery: [
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&q=80&w=800"
    ],
    amenities: [
      "Zen Landscaped Parks",
      "Security Sentry Gatehouses",
      "Lush Palm Avenues",
      "Eco-friendly Electric Systems",
      "Immediate High Yield Resale Desk"
    ],
    pricing: {
      sizeRange: "1,200 - 2,400 Sq. Ft.",
      priceRange: "₹24 Lakhs - ₹48 Lakhs (Sold Out)",
      startingRange: 2400000,
      startingFromText: "₹2,000 / Sq. Ft.",
      emiStartsText: "Completed Registry"
    },
    investmentRoi: {
      expectedAppreciationYearlyPercent: 28.5,
      initialPlotValue: 2400000,
      possessionTimelineMonths: 0
    }
  },
  {
    id: "ak-ih-rewa",
    name: "AK Imperial Heights - Rewa Outer link",
    state: "Madhya Pradesh",
    category: "Residential",
    status: "Ready to Registry",
    location: "Chorhatta Airport Bypass Link, Rewa",
    city: "Rewa",
    tagline: "Elevating the Heart of Madhya Pradesh",
    description: "As Rewa joins the commercial airport map of Central India, AK Imperial Heights presents premium residential plots positioned exceptionally in the city's highest-priority path of expansion. A legal gold standart layout, certified with zero dispute clearance certificates.",
    droneImage: "https://images.unsplash.com/photo-1602941525421-8f8b81d3edbb?auto=format&fit=crop&q=80&w=1200", 
    siteVideoUrl: "https://assets.mixkit.co/videos/preview/mixkit-aerial-view-of-a-resort-with-a-fancy-pool-42544-large.mp4",
    masterPlanUrl: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&q=80&w=800",
    locationMapUrl: "https://images.unsplash.com/photo-1548345680-f5475ea5df84?auto=format&fit=crop&q=80&w=800",
    gallery: [
      "https://images.unsplash.com/photo-1602941525421-8f8b81d3edbb?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&q=80&w=800"
    ],
    amenities: [
      "Grand Gated Compound Walls",
      "Overhead Water Multi-Storage",
      "Concrete Durable Interlock Roads",
      "Immediate Mutation Desks",
      "Children's Mini-Amusement Arena"
    ],
    pricing: {
      sizeRange: "1,200 - 3,000 Sq. Ft.",
      priceRange: "₹15 Lakhs - ₹37 Lakhs",
      startingRange: 1500000,
      startingFromText: "₹1,250 / Sq. Ft.",
      emiStartsText: "₹11,800 / Month onwards"
    },
    investmentRoi: {
      expectedAppreciationYearlyPercent: 19.5,
      initialPlotValue: 1500000,
      possessionTimelineMonths: 0
    }
  },
  {
    id: "ak-se-satna",
    name: "AK Sovereign Estate - Satna Corporate Highway",
    state: "Madhya Pradesh",
    category: "Commercial",
    status: "Under Development",
    location: "National Highway Link Bypass, Satna",
    city: "Satna",
    tagline: "Institutional Sovereignty, High Appreciation Yields",
    description: "AK Sovereign Estate is a hybrid residential-commercial luxury layout that caters to premium automotive showrooms, corporate training centers, and luxury country houses. Ready with dense green buffers and massive 50-feet internal highway arterial roads.",
    droneImage: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&q=80&w=1200", 
    siteVideoUrl: "https://assets.mixkit.co/videos/preview/mixkit-aerial-view-of-suburban-houses-at-sunset-41585-large.mp4",
    masterPlanUrl: "https://images.unsplash.com/photo-1581094719561-3965debc1fb9?auto=format&fit=crop&q=80&w=800",
    locationMapUrl: "https://images.unsplash.com/photo-1569336415962-a4bd9f69cd83?auto=format&fit=crop&q=80&w=800",
    gallery: [
      "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=800"
    ],
    amenities: [
      "Heavy Infrastructure Load-Bearing Mainline",
      "Premium Boundary Grid Boundaries",
      "Smart Sewage Filtration System",
      "Solar Lighting Grid Installations",
      "Elite Investment Consulting Concierge"
    ],
    pricing: {
      sizeRange: "2,000 - 6,000 Sq. Ft.",
      priceRange: "₹36 Lakhs - ₹1.08 Crore",
      startingRange: 3600000,
      startingFromText: "₹1,800 / Sq. Ft.",
      emiStartsText: "₹28,500 / Month onwards"
    },
    investmentRoi: {
      expectedAppreciationYearlyPercent: 25.5,
      initialPlotValue: 3600000,
      possessionTimelineMonths: 8
    }
  }
];

export const TIMELINE_EVENTS: TimelineEvent[] = [
  {
    year: "2018",
    title: "The Legacy Begins",
    description: "A. K. Infradream Limited was incorporated in Uttar Pradesh (Prayagraj) with a radical objective: bringing corporate transparency, boundary safety, and structured developments to high-growth suburban corridors."
  },
  {
    year: "2020",
    title: "Scaling New State Horizons",
    description: "Expanded our structural layout footprint into Bihar, establishing corporate offices in Patna. Successfully delivered 2,500+ plots with immediate mutations and registered titles despite economic lockdowns."
  },
  {
    year: "2022",
    title: "Centres of Excellence in M.P.",
    description: "Launched flagship 'AK Dream City' developments in Madhya Pradesh (Satna, Rewa), creating institutional investment paradigms backed by a state-of-the-art associate network of over 5,000 members."
  },
  {
    year: "2024",
    title: "The 10k Associate Milestone",
    description: "Recognized as the 'Preferred Brand for Land Wealth Creation' with our associate framework crossing 10,000+ experts and launching deep layout standardizations across Prayagraj, Varanasi, and Gaya."
  },
  {
    year: "2026",
    title: "Enterprise Digital & Smart Avenues",
    description: "Pioneering eco-gated layouts with solar-powered microgrids, online land tracking, premium green areas, and real-time AI modeling. Moving confidently towards ₹1,000 crore valuation trajectory."
  }
];

export const LUXURY_AWARDS: Award[] = [
  {
    id: "gfa-2023",
    title: "Global Fame Award 2023",
    organization: "Global Excellence Forum",
    year: "2023",
    description: "Awarded for Outstanding Quality and Immediate Registry Transparency in Multi-State Land Developments.",
    category: "Corporate Excellence"
  },
  {
    id: "ia-2024",
    title: "Socio-Economic Impact Award 2024",
    organization: "Asia Leadership Awards",
    year: "2024",
    description: "Honoring our exceptional job creation, rural layout developments, and associate wealth creation since 2018.",
    category: "Social Contribution"
  },
  {
    id: "pba-2025",
    title: "Preferred Brand Award",
    organization: "India Property Summit",
    year: "2025",
    description: "Elected by consumers as the most secure developer with 100% legal clearance and fastest plot dispute resolutions.",
    category: "Customer Trust"
  },
  {
    id: "lop-2025",
    title: "Legends of Prayagraj Landmark Developer",
    organization: "State Elite Council",
    year: "2025",
    description: "Prestigious recognition celebrating our profound contribution to transforming Prayagraj into a highly-prized central hub.",
    category: "Regional Pride"
  }
];

export const EXECUTIVE_LEADERS: Leader[] = [
  {
    id: "md-anshu",
    name: "Mr. Anshu Verma",
    role: "Managing Director",
    image: "https://images.unsplash.com/photo-1542909168-82c3e7fdca5c?auto=format&fit=crop&q=80&w=400", // Sleek executive look
    bio: "Mr. Anshu Verma directs the tactical vision, ethical standards, and grand scale development projects at A. K. Infradream Limited. Under his stewardship, the concern has grown from a local Prayagraj plotting enterprise to an upscale, multi-state real estate powerhouse operating across Uttar Pradesh, Bihar, and Madhya Pradesh.",
    qualifications: [
      "Master of Business Administration (Finance & Operations)",
      "12+ Years Enterprise Real Estate Strategy",
      "Lobbyist for Clean Land Ownership Policies"
    ],
    signature: "Anshu Verma"
  },
  {
    id: "dir-ajay",
    name: "Mr. Ajay Pratap Singh",
    role: "Director of Land Acquisitions",
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=400",
    bio: "Securing pristine, highly appreciative land assets is the baseline of our elite project pipeline. Ajay leads our hyper-rigorous legal search, government liaison office, and title verification cells, assuring zero-dispute land blocks.",
    qualifications: [
      "Bachelor of Laws (LL.B, Real Property Honors)",
      "Ex-Advisor to Land Allocation Committees",
      "Pioneer of Fast-Track Land Mutation Rules"
    ]
  },
  {
    id: "dir-priya",
    name: "Mrs. Priya Sharma",
    role: "Director of Associate Strategy & Outreach",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400",
    bio: "Our powerful ecosystem of 10,000+ trust associates is our finest competitive defense. Priya manages multi-state channel relations, regional branch office development, and our high-fidelity customer relations panels.",
    qualifications: [
      "M.Sc Corporate Communications",
      "Alumna of Elite Sales Operations Institute",
      "Recognized Champion of Women in PropTech"
    ]
  }
];

export const CLIENT_REVIEWS: Testimonial[] = [
  {
    id: "test-1",
    name: "Devendra Mishra",
    occupation: "Retired Senior Defense Officer, Prayagraj",
    text: "Buying plots in Prayagraj has historically been stressful due to title disputes. A. K. Infradream changed everything for me. The transition from booking to registry and the 100% boundary allocation was completed in less than 30 days. Truly an institutional experience.",
    rating: 5,
    projectBought: "AK Dream City Prayagraj Prime",
    investmentGrowthText: "+42% appreciation in 18 months",
    avatarUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150"
  },
  {
    id: "test-2",
    name: "Dr. Alok Ranjan Sinha",
    occupation: "Senior Consultant Cardiologist, Patna",
    text: "Since Patna is urbanizing rapidly, I wanted a highly valued commercial block in Bihta. AK Dream City Patna Smart Central was chosen due to its massive highway accessibility and RERA certified documentation. Highly professional, gold service standard.",
    rating: 5,
    projectBought: "AK Dream City Patna Smart Central",
    investmentGrowthText: "₹90L plot valued at ₹1.35Cr in active market",
    avatarUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=150"
  },
  {
    id: "test-3",
    name: "Kunal Jaiswal & Family",
    occupation: "Agro-Enterprise Founder, Satna / Rewa",
    text: "We chose the AK Sovereign estate for setting up our main corporate regional villa. Immediate access to the bypass grid, secure boundaries, and underground cabling made it the most advanced layout on offer. Our trust is completely earned.",
    rating: 5,
    projectBought: "AK Sovereign Estate",
    investmentGrowthText: "Subsequent purchase of 2 additional inventory units",
    avatarUrl: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=150"
  }
];

export const CORPORATE_NEWS: NewsItem[] = [
  {
    id: "news-1",
    title: "AK Infradream Limited Launches Flagship Smart Communities in UP-MP Green Avenues",
    date: "June 1, 2026",
    category: "Launch",
    summary: "Introducing solar-integrated plot designs with wider roads, advanced smart-drain systems, and fast-track mutation clearance dashboards.",
    content: "Seeking to secure future family legacies, Indian real estate investors are pivoting directly to legally secure, high-tech gated layout communities. In response, AK Infradream Limited has launched 14 new development grids in key growth avenues spanning U.P. and Madhya Pradesh. Backed by immediate mutation clearances, wide pitch-asphalt drive avenues, security control towers, and beautifully landscaped open spaces, this launch is targeted to generate over ₹300 Crores in direct regional investment.",
    image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&q=80&w=800",
    reads: "4.8k reads"
  },
  {
    id: "news-2",
    title: "A. K. Infradream Limited Retains 'Legends of Prayagraj' Visual Real Estate Trophy",
    date: "May 14, 2026",
    category: "Award",
    summary: "Recognized by regional state bodies for outstanding social contribution and delivering secure plots to thousands of Prayagraj residents.",
    content: "During the state real estate conclave held at the Prayagraj Town Hall, A. K. Infradream Limited was honored with the 'Legends of Prayagraj - Most Trusted Developer' trophy. Managing Director Mr. Anshu Verma received the award from elite state representatives. This recognizes A.K.'s pristine clean track record since 2018 in developing luxurious gated micro-townships and its strong associate network.",
    image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=800",
    reads: "3.2k reads"
  },
  {
    id: "news-3",
    title: "Patna Metropolitan Expansion: AK Smart Central Begins Block Foundation Laying",
    date: "April 22, 2026",
    category: "Corporate",
    summary: "Active infrastructure deployment begins at Patna's Bihta Highway junction, introducing high-capacity commercial avenues.",
    content: "AK Infradream's prestigious development block 'Patna Smart Central' has officially entered the heavy-laying infrastructure phase. Over 40,000 square yards of primary internal commercial avenues are undergoing grading. The project includes reinforced multi-axle vehicular asphalt highways, commercial underground transformer frameworks, and elite high-speed digital networks, promising major commercial growth for Bihta and Patna.",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=800",
    reads: "2.1k reads"
  }
];

export const CORPO_DETAILS = {
  cin: "U45201UP2018PLC102542",
  pan: "AAGCA8852M",
  tan: "ALDP01285F",
  reraUp: "UPRERAPRJ882194",
  reraBihar: "BRERAPROJ115201",
  reraMp: "MPRERAPROJ091244",
  
  phone1: "+91 7081228384",
  phone2: "+91 9415228517",
  email: "akdreamcity@gmail.com",
  whatsappUrl: "https://wa.me/917081228384?text=Greetings%20AK%20Dream%20City!%20I%20am%20interested%20in%20arranging%20a%20luxury%20site%20visit.",
  
  corporateOffice: "22-F 1st Floor, Jawaharlal Nehru Road, Tagore Town, Prayagraj, U.P., India 211002",
  registeredOffice: "Bada Chaka, Naini, Prayagraj, U.P., India 211008",
  
  branches: [
    { name: "Prayagraj Corporate HQ", address: "Tagore Town, Prayagraj, U.P." },
    { name: "Patna Executive Branch", address: "Kankarbagh Main Loop, Patna, Bihar" },
    { name: "Satna Property Terminal", address: "Sher Chowk Corridor, Satna, M.P." },
    { name: "Rewa Royal Bureau", address: "Civil Lines High Street, Rewa, M.P." }
  ]
};

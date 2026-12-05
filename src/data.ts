import { Project, Experience, Skill, Software, Testimonial } from './types';

export const projectsData: Project[] = [
  {
    id: 'dore-spotify-case-study',
    title: 'Doré × Spotify',
    category: 'Case Study',
    year: '2026',
    imageUrl: '/Branding/Case_Study_2/cover.png',
    description: "Doré × Spotify is a conceptual collaboration that brings together two everyday rituals — coffee and music. The campaign connects customers with curated playlists based on their moods through scannable Spotify Codes on coffee cup sleeves. It transforms an ordinary coffee break into a more personal, enjoyable and meaningful experience.",
    sections: [
      { heading: 'Project Description', body: "Doré × Spotify is a conceptual collaboration that brings together two everyday rituals — coffee and music. The campaign connects customers with curated playlists based on their moods through scannable Spotify Codes on coffee cup sleeves. It transforms an ordinary coffee break into a more personal, enjoyable and meaningful experience." },
      { heading: 'Creative Fields', body: "Advertising · Graphic Design · Art Direction" },
      { heading: 'Project Brief', body: "To conceptualise a collaboration between Doré Café and Spotify that connects coffee, music and human emotions through an interactive campaign." },
      { heading: 'Consumer Insight', body: "We choose our coffee according to what we crave, just as we choose our music according to how we feel. Both become personal rituals that reflect our moods and emotions." },
      { heading: 'Design Challenge', body: "To bring two distinct brands together in a way that feels natural, engaging and emotionally relevant, while maintaining their individual brand identities." },
      { heading: 'Creative Solution', body: "A mood-based campaign where customers can scan the Spotify Code on their coffee cup sleeve or takeaway card to discover a playlist curated around how they feel. The experience extends beyond coffee, creating a personal connection through music." }
    ],
    client: 'Doré Café × Spotify',
    role: 'Art Director & Graphic Designer',
    duration: '15 days',
    industry: 'Coffee & Music',
    colors: ['#1DB954', '#F5E6D3', '#0B3D2E'],
    typography: [],
    beforeImg: '/Branding/Case_Study_2/slider-1.png',
    afterImg: '/Branding/Case_Study_2/slider-2.png',
    applications: [
      { title: 'Tray & Playlist Card', imageUrl: '/Branding/Case_Study_2/e1.png' },
      { title: 'Mood Card & Playlist', imageUrl: '/Branding/Case_Study_2/e2.png' },
      { title: 'Cup Sleeve Codes', imageUrl: '/Branding/Case_Study_2/e3.png' },
      { title: 'Scanning the Card', imageUrl: '/Branding/Case_Study_2/e4.png' },
      { title: 'Nostalgia Mood Card', imageUrl: '/Branding/Case_Study_2/e5.png' },
      { title: 'Takeaway Cup', imageUrl: '/Branding/Case_Study_2/e6.png' },
      { title: 'Cup Sleeve Range', imageUrl: '/Branding/Case_Study_2/e7.png' },
      { title: 'Scan to Play', imageUrl: '/Branding/Case_Study_2/e8.png' },
      { title: 'Instagram Profile', imageUrl: '/Branding/Case_Study_2/e9.png' },
      { title: 'Storefront & Menu Tags', imageUrl: '/Branding/Case_Study_2/e10.png' }
    ],
    mockups: [
      { imageUrl: '/Branding/Case_Study_2/c2.png', alt: 'Insight' },
      { imageUrl: '/Branding/Case_Study_2/c3.png', alt: 'Music is not only something we hear, it is a feeling we choose' },
      { imageUrl: '/Branding/Case_Study_2/c4.png', alt: 'The tension' },
      { imageUrl: '/Branding/Case_Study_2/c5.png', alt: 'Every mood has a playlist' }
    ]
  },
  {
    id: 'duratech-branding',
    title: 'Duratech Branding',
    category: 'Branding',
    year: '2025',
    imageUrl: '/Branding/Duratech/Duratech_1.png',
    description: "Duratech is a tile adhesive and construction chemicals brand built on the belief that strong bonds create lasting strength. Beyond its products, the brand stands for trust, reliability, and long-lasting connections. The branding aims to translate these values into a strong, modern, and cohesive visual identity that reflects Duratech's technical expertise while establishing a sense of confidence and trust.",
    brief: "Create a modern, energetic identity for Duratech that reflects trust and quality. Build a bold, versatile brand that fits seamlessly into modern architecture, evolving infrastructure and every construction space.",
    challenges: [
      "Building a modern and distinctive identity for a construction chemicals brand while retaining its core values of trust, strength and durability.",
      "Creating a consistent visual language that works across diverse products, packaging, digital platforms and marketing materials.",
      "Making technical product communication more engaging and approachable without compromising clarity or credibility."
    ],
    solutions: [
      "Developed a bold visual identity using a distinctive logo, strong typography and a navy, orange and beige colour palette to establish brand recognition.",
      "Created a flexible design system with consistent colours, typography, graphic elements and layouts across packaging, stationery, uniforms and digital communication.",
      "Introduced a friendly brand mascot, product-focused visuals and relatable campaign concepts to simplify technical messaging and give Duratech a more approachable personality."
    ],
    client: 'Duratech Industries',
    role: 'Design Head & Brand Identity Designer',
    industry: 'Building & Construction',
    duration: '1 month',
    colors: ['#0A2241', '#EBE9DD', '#969899'],
    typography: [],
    beforeImg: '/Branding/Duratech/mockup.png',
    afterImg: '/Branding/Duratech/SLIDERR2.png',
    applications: [
      { title: 'Building Signage', imageUrl: '/Branding/Duratech/ad_1.png' },
      { title: 'Staff Uniform', imageUrl: '/Branding/Duratech/ad_3.png' },
      { title: 'Delivery Vehicle', imageUrl: '/Branding/Duratech/ad_6.png' },
      { title: 'Safety Helmet', imageUrl: '/Branding/Duratech/ad_8.png' }
    ],
    mockups: [
      { imageUrl: '/Branding/Duratech/draft.png', alt: 'Duratech mascot design and character sheet' },
      { imageUrl: '/Branding/Duratech/mockup.png', alt: 'Duratech logo construction grid' },
      { imageUrl: '/Branding/Duratech/ad_2.png', alt: 'Business Cards' },
      { imageUrl: '/Branding/Duratech/ad_4.png', alt: 'Presentation Folder' },
      { imageUrl: '/Branding/Duratech/ad_5.png', alt: 'Notebook & Letterhead' },
      { imageUrl: '/Branding/Duratech/ad_7.png', alt: 'Invoice' }
    ]
  },
  {
    id: 'sajke-branding',
    title: 'Sajke Clothing',
    category: 'Branding',
    year: '2026',
    imageUrl: '/Branding/sajke/COVERRR2.png',
    description: "Sajke is a modern fashion brand that celebrates simplicity, elegance, and femininity. It brings together beautiful designs, soft details, and timeless styles to create outfits that feel both comfortable and classy. Sajke is made for women who love looking effortlessly stylish and believe in keeping fashion simple yet elegant.",
    brief: "To redesign Sajke's visual identity to reflect its elegant and feminine personality, while creating a consistent brand experience across packaging, stationery and social media.",
    challenges: [
      "Balancing traditional aesthetics with a modern look.",
      "Creating a premium yet minimal visual identity.",
      "Reflecting elegance and femininity through design.",
      "Maintaining consistency across all brand applications.",
      "Making the brand stand out in the fashion market."
    ],
    solutions: [
      "Designed a serif wordmark with flowing curves to express elegance and femininity.",
      "Chose maroon, cream and muted pink to reflect warmth and sophistication.",
      "Used fabric textures to establish a connection with traditional clothing.",
      "Combined minimal layouts with elegant typography and natural photography.",
      "Created a consistent visual identity across packaging, stationery and social media."
    ],
    client: 'Sajke Clothing',
    role: 'Brand Identity Designer',
    duration: '7 days',
    industry: 'Fashion & Apparel',
    colors: ['#5B0F1A', '#F3E9DC', '#D9A5A8'],
    typography: [],
    beforeImg: '/Branding/sajke/ad_3.png',
    afterImg: '/Branding/sajke/sliderrrr2.png',
    applications: [
      { title: 'Instagram Stories', imageUrl: '/Branding/sajke/ad_4.png' },
      { title: 'Instagram Profile', imageUrl: '/Branding/sajke/ad_7.png' }
    ],
    mockups: [
      { imageUrl: '/Branding/sajke/ad_5.png', alt: 'Invoice and thank-you cards' },
      { imageUrl: '/Branding/sajke/ad_6.png', alt: 'Shopping bag and business cards' }
    ]
  },
  {
    id: 'silence-campaign',
    title: 'Silence doesn’t mean “yes”',
    category: 'Advertisement',
    year: '2025',
    imageUrl: '/Branding/Silence/ad_1.png',
    description: "A minimal yet striking social campaign driven by high contrast and restrained colour. Partially concealed faces create tension, revealing just enough to evoke curiosity. The tone is quiet, subtle and thought-provoking, leaning into discomfort to encourage reflection rather than direct instruction.",
    sections: [
      { heading: 'Style', body: "Minimal yet striking, driven by high contrast and restrained color. Partially concealed faces create tension revealing just enough to evoke curiosity." },
      { heading: 'Tone', body: "Quiet, subtle, and thought-provoking. It leans into discomfort, encouraging reflection rather than direct instruction." },
      { heading: 'Direction', body: "Built around everyday emotional interactions. Highlights what is said versus what is truly meant, bringing the ‘unspoken’ into focus." },
      { heading: 'Art Direction', body: "Close-up portraits with obscured expressions on bold, minimal backgrounds. A dominant red palette paired with clean typography for sharp, clear messaging." }
    ],
    client: 'Vishākhā',
    role: 'Graphic Designer',
    duration: '1.5 months',
    industry: 'Social Awareness Campaign',
    colors: ['#8B1A1F', '#E02027', '#FDFDF1'],
    typography: [],
    conceptImg: '/Branding/Silence/ad_2.png',
    applications: [
      { title: 'Bus Shelter Posters', imageUrl: '/Branding/Silence/ad_6.png' },
      { title: 'Billboard', imageUrl: '/Branding/Silence/ad_7.png' },
      { title: 'Wall Posters', imageUrl: '/Branding/Silence/ad_8.png' },
      { title: 'Metro Station Board', imageUrl: '/Branding/Silence/ad_9.png' },
      { title: 'Newspaper Ad', imageUrl: '/Branding/Silence/ad_10.png' },
      { title: 'Instagram', imageUrl: '/Branding/Silence/ad_11.png' }
    ],
    mockups: [
      { imageUrl: '/Branding/Silence/ad_3.png', alt: 'Ideation and concept development' },
      { imageUrl: '/Branding/Silence/ad_4.png', alt: 'Campaign strategy' },
      { imageUrl: '/Branding/Silence/ad_5.png', alt: 'Visual rationale' }
    ]
  },
  {
    id: 'dore-branding',
    title: 'Doré Bakery & Coffee House',
    category: 'Branding',
    year: '2026',
    imageUrl: '/Branding/Branding_3/1.gif',
    description: "Doré is a contemporary neighbourhood bakery inspired by the simple pleasure of freshly baked treats and everyday coffee rituals. From flaky croissants and soft cream rolls to cookies, cupcakes and carefully brewed coffee, Doré brings together comforting flavours and a playful visual identity. Every detail, from the way a pastry is wrapped to the way a coffee is served, is designed to make the everyday feel a little more special.",
    brief: "To create a warm and playful visual identity for Doré that reflects its personality and connects with customers through thoughtful branding, packaging and café experiences.",
    challenges: [
      "Balancing playfulness with simplicity.",
      "Bringing coffee and bakery culture together under one identity.",
      "Creating a familiar yet distinctive brand personality.",
      "Making everyday café experiences visually memorable.",
      "Maintaining consistency across all brand applications."
    ],
    solutions: [
      "Designed a handwritten wordmark to create a warm and personal feel.",
      "Used earthy brown, cream and terracotta shades inspired by coffee and baked goods.",
      "Created playful, hand-drawn illustrations of bakery products.",
      "Paired monospaced and sans-serif fonts for a clean yet distinctive look.",
      "Extended the visual identity across packaging, menus and café essentials."
    ],
    client: 'Doré Bakery & Coffee House',
    role: 'Brand Identity Designer',
    duration: '10 days',
    industry: 'Bakery & Café',
    colors: ['#542A20', '#F3EADC', '#C2693F'],
    typography: [],
    beforeImg: '/Branding/Branding_3/2.png',
    afterImg: '/Branding/Branding_3/3.png',
    applications: [
      { title: 'Storefront Signage', imageUrl: '/Branding/Branding_3/11.png' },
      { title: 'Paper Bags & Moodboard', imageUrl: '/Branding/Branding_3/12.png' },
      { title: 'Tote Bag & Bread Tag', imageUrl: '/Branding/Branding_3/13.png' },
      { title: 'Price Tag', imageUrl: '/Branding/Branding_3/15.png' },
      { title: 'Coffee Cup & Gift Wrap', imageUrl: '/Branding/Branding_3/16.png' },
      { title: 'Bread Banner', imageUrl: '/Branding/Branding_3/17.png' }
    ],
    mockups: [
      { imageUrl: '/Branding/Branding_3/4.png', alt: 'Hand-drawn bakery illustrations' },
      { imageUrl: '/Branding/Branding_3/5.png', alt: 'Wordmark, symbol and colour lockups' },
      { imageUrl: '/Branding/Branding_3/6.png', alt: 'Business cards' },
      { imageUrl: '/Branding/Branding_3/7.png', alt: 'Embroidered apron' },
      { imageUrl: '/Branding/Branding_3/8.png', alt: 'Business card with pastries' },
      { imageUrl: '/Branding/Branding_3/9.png', alt: 'Napkin, coffee bag and menu' },
      { imageUrl: '/Branding/Branding_3/10.png', alt: 'Coffee cups' },
      { imageUrl: '/Branding/Branding_3/14.png', alt: 'Wrapping paper' }
    ]
  },
  {
    id: 'aroha-branding',
    title: 'Aroha Cosmetics',
    category: 'Branding',
    year: '2025',
    imageUrl: '/Branding/Branding_4/cover.png',
    description: "Aroha is a premium skincare brand built around the idea of timeless beauty. It celebrates beauty at every age and encourages self-care through simple, everyday rituals. The brand brings together elegance, softness and simplicity.",
    brief: "To develop a distinctive brand identity and packaging system for Aroha, inspired by the hourglass as a symbol of time and timeless beauty. The aim was to create a premium yet approachable visual identity that reflects the brand's philosophy.",
    challenges: [
      "Representing timeless beauty without relying on conventional anti-ageing narratives.",
      "Translating the concept of an hourglass into a meaningful packaging design.",
      "Creating a distinct identity in a crowded skincare market.",
      "Maintaining visual consistency across different products and brand applications."
    ],
    solutions: [
      "Used the hourglass as the core inspiration, representing the passage of time and beauty beyond age.",
      "Developed sculptural packaging with soft curves and rounded forms.",
      "Introduced a muted blue colour palette to evoke calmness, purity and freshness.",
      "Paired elegant serif typography with minimal layouts to create a refined visual identity.",
      "Extended the visual language across packaging, campaigns, digital platforms and retail experiences."
    ],
    client: 'Aroha Cosmetics',
    role: 'Brand Identity & Packaging Designer',
    duration: '15 days',
    industry: 'Skincare & Cosmetics',
    colors: ['#6D88A5', '#869EBF', '#FFFFFF'],
    typography: [],
    beforeImg: '/Branding/Branding_4/slider-1.png',
    afterImg: '/Branding/Branding_4/slider-2.png',
    applications: [
      { title: 'Product Range', imageUrl: '/Branding/Branding_4/mockups-07.png' },
      { title: 'Everyday Care Flat Lay', imageUrl: '/Branding/Branding_4/mockups-09.png' },
      { title: 'Lip Balm & Business Card', imageUrl: '/Branding/Branding_4/mockups-10.png' },
      { title: 'Instagram Stories', imageUrl: '/Branding/Branding_4/mockups-11.png' },
      { title: 'Retail Storefront', imageUrl: '/Branding/Branding_4/mockups-12.png' }
    ],
    mockups: [
      { imageUrl: '/Branding/Branding_4/brand-assessts-03.png', alt: 'Monogram concept' },
      { imageUrl: '/Branding/Branding_4/brand-assessts-05.png', alt: 'Wordmark and monogram construction' },
      { imageUrl: '/Branding/Branding_4/brand-assessts-06.png', alt: 'Brand photography and packaging' },
      { imageUrl: '/Branding/Branding_4/brand-assessts-08.png', alt: 'Packaging and brand photography' }
    ]
  },
  {
    id: 'mumma-cub-case-study',
    title: 'Mumma Cub',
    category: 'Case Study',
    year: '2026',
    imageUrl: '/Branding/Case_Study_1/cover.png',
    description: "Mumma Cub is a little village for young mothers to connect, grow and support one another. Built around motherhood, friendship and shared experiences, it creates a welcoming space where mothers can feel understood, celebrated and connected.",
    brief: "To develop a warm, playful and distinctive brand identity that reflects the spirit of motherhood and community. The aim was to create a visual language that feels friendly and comforting while maintaining a premium and contemporary appeal.",
    challenges: [
      "Balancing a playful identity with a mature, premium aesthetic.",
      "Representing motherhood beyond conventional mother-and-child imagery.",
      "Creating a sense of belonging, warmth and emotional connection.",
      "Developing a flexible visual identity that works across digital and physical applications."
    ],
    solutions: [
      "Designed a playful wordmark by combining the letter ‘M’ with features inspired by a tiger cub, representing motherhood, affection and growth.",
      "Introduced a warm colour palette of pastel pink, yellow, orange and brown to communicate comfort, happiness and warmth.",
      "Developed five organic graphic elements representing positivity, connection, growth, belonging and joy.",
      "Combined playful forms with elegant typography to balance friendliness and sophistication.",
      "Extended the visual identity through patterns, merchandise, stationery, social media and community event invitations."
    ],
    client: 'Mumma Cub',
    role: 'Brand Identity Designer',
    duration: '10 days',
    industry: 'Community & Parenting',
    colors: ['#F9AA4D', '#F6DFB3', '#F38BA2', '#644A49', '#FADBE7'],
    typography: [],
    beforeImg: '/Branding/Case_Study_1/slider-1.gif',
    afterImg: '/Branding/Case_Study_1/sliderr-2.png',
    applications: [
      { title: 'Instagram Stories', imageUrl: '/Branding/Case_Study_1/m1.png' },
      { title: 'Puzzle Shape Photo', imageUrl: '/Branding/Case_Study_1/m2.png' },
      { title: 'Sun Illustration', imageUrl: '/Branding/Case_Study_1/m3.png' },
      { title: 'Flower Photo & T-shirt', imageUrl: '/Branding/Case_Study_1/m4.png' },
      { title: 'Bookmark & House Photo', imageUrl: '/Branding/Case_Study_1/m5.png' }
    ],
    mockups: [
      { imageUrl: '/Branding/Case_Study_1/a1.png', alt: 'Mumma Cub wordmark' },
      { imageUrl: '/Branding/Case_Study_1/a2.png', alt: 'Monogram concept' },
      { imageUrl: '/Branding/Case_Study_1/a3.png', alt: 'Icons and colour palette' },
      { imageUrl: '/Branding/Case_Study_1/a4.png', alt: 'Postcard' }
    ]
  }
];

export const experienceData: Experience[] = [
  {
    id: 'exp-1',
    duration: "Dec '24 — Present",
    company: 'Duratech Industries',
    role: 'Design Head & Social Media Manager',
    description: 'Steering the visual identity, brand communications, and digital product assets while engineering social media outreach channels.',
    bullets: [
      'Orchestrated complete brand overhauls for core industrial products, elevating professional digital visibility.',
      'Produced engaging visual stories, product packaging die-cuts, and responsive marketing banners.',
      'Collaborated with engineering teams to ensure design specifications matched real-world production materials.',
      'Scaled active digital engagement metrics by 140% via high-fidelity, interactive motion graphics content.'
    ],
    category: 'experience'
  },
  {
    id: 'exp-2',
    duration: "Dec '24 — Present",
    company: 'Freelance Design Studio',
    role: 'Lead Graphic Designer',
    description: 'Partnering with premium niche brands to sculpt identity monographs, luxury product packaging boxes, and digital interfaces.',
    bullets: [
      'Articulated the flagship brand monogram and identity blueprint for Ritva Co. Bespoke Jewelers.',
      'Created custom cosmetics packaging assets and logo layouts for Aroha Skincare Organics.',
      'Configured high-conversion marketing layouts, catalog booklets, and brand guidelines sheets.',
      'Synthesized complex creative briefs into elegant, minimalist visual assets.'
    ],
    category: 'experience'
  },
  {
    id: 'exp-3',
    duration: "Dec '24 — May '26",
    company: 'Mandala Art Gallery',
    role: 'Social Media Strategist & Creator',
    description: 'Crafted multi-channel creative directions, photographic narratives, and visual stories for contemporary and traditional art exhibits.',
    bullets: [
      'Curated visually refined grid designs, artist spotlight profiles, and promotional media books.',
      'Employed strategic storytelling to build an immersive digital experience connecting physical gallery spaces to collectors worldwide.',
      'Increased catalog inquiry rates by 80% through tailored design pamphlets and aesthetic video promotions.'
    ],
    category: 'experience'
  },
  {
    id: 'edu-1',
    duration: '2023 — 2027',
    company: 'JECRC University, Jaipur',
    role: 'Bachelor of Visual Arts (BVA)',
    description: 'Deep diving into design theory, advanced spatial geometry, typography architectures, print packaging methodologies, and fine arts principles.',
    bullets: [
      'Specialized focus on corporate brand layouting, industrial packaging die-cuts, and visual communication.',
      'Recognized with academic and designer honors for experimental graphic applications.',
      'Active student body designer leader representing the premier School of Design.'
    ],
    category: 'education'
  },
  {
    id: 'edu-2',
    duration: '2025',
    company: 'WS Cube Tech, Jodhpur',
    role: 'Digital Marketing & Ads Management Certification',
    description: 'A comprehensive operational program focusing on consumer behavior dynamics, search engine visibility, paid conversion funnels, and data analytics.',
    bullets: [
      'Mastered target audience indexing, conversion optimization loops, and dynamic Meta Ads structures.',
      'Applied analytic structures to design systems, linking aesthetic visual choices with high-performing click conversions.',
      'Studied user-centered brand narratives in high-competition modern retail industries.'
    ],
    category: 'education'
  }
];

export const skillsData: Skill[] = [
  { name: 'Brand Identity & Storytelling', description: "Creating unique brand identities through logos, typography, colours and visual elements. Building a consistent story that reflects the brand's personality." },
  { name: 'Creative Strategy & Ideation', description: 'Developing fresh ideas through research, brainstorming and creative exploration. Turning concepts into meaningful and effective design solutions.' },
  { name: 'Visual Design & Art Direction', description: 'Using typography, imagery, colours and layouts to create engaging visuals. Maintaining a clear and consistent visual language.' },
  { name: 'Advertising & Campaign Design', description: 'Creating impactful campaigns and advertisements that communicate brand messages. Combining creative concepts with visuals to capture audience attention.' },
  { name: 'Brand Research & Communication', description: 'Understanding brands, audiences and market trends through research and case studies. Using insights to develop relevant design concepts and communication strategies.' }
];

export const softwareData: Software[] = [
  { name: 'Photoshop', category: 'design' },
  { name: 'Illustrator', category: 'design' },
  { name: 'After Effects', category: 'design' },
  { name: 'Premiere Pro', category: 'design' },
  { name: 'Procreate', category: 'design' },
  { name: 'Corel Draw', category: 'design' }
];

export const testimonialsData: Testimonial[] = [
  {
    id: "test-1",
    name: "Shivani Kaushik",
    role: "Dean",
    company: "Jaipur School Of Design",
    text: "Vanshika has been a sincere, hardworking, and wonderful intern at the Jaipur School of Design. She was responsible, attentive to detail, and prompt, and she took initiative whenever support was needed. Her commitment, willingness to learn, and warm presence made her a valued part of our team.",
    rating: 5
  },
  {
    id: "test-2",
    name: "Riti Agarwal",
    role: "Founder",
    company: "Ritva",
    text: "I really love how the logo has turned out! I wanted Ritva to feel elegant and connected to its Kashmiri roots, without looking too traditional, and you've captured that beautifully. It's simple yet distinctive, with the premium feel I wanted, and feels very much like Ritva. Loved working with you!",
    rating: 5
  },
  {
    id: "test-3",
    name: "Divyansh",
    role: "Founder",
    company: "Duratech",
    text: "I'm really happy with how you've transformed Duratech's identity. We wanted a more modern, professional look while keeping the trust and reliability our customers associate with us. You brought consistency across the logo, colours, packaging, website and social media, and you understood our industry. Really appreciate your effort and creativity!",
    rating: 5
  },
  {
    id: "test-4",
    name: "Vasudha Sharma",
    role: "Founder",
    company: "Mandala Art, Gallery, Studio, Academy & Trust",
    text: "Working with Vanshika was a lovely experience. She took the time to understand our work before coming up with ideas, and her thoughtful approach made our social media feel more active, organised and engaging. She understood that Mandala is about people, learning, creativity and community. Thank you, Vanshika!",
    rating: 5
  }
];

export const achievementsData = [
  {
    title: 'Best Designer Award | Innov8 2024',
    description: 'Awarded for exceptional creative thinking, architectural layout accuracy, and impactful visual communication solutions in a high-intensity design summit.'
  },
  {
    title: 'JECRC Admission Campaign 2025',
    description: 'Selected as the primary creative face and designer represent of the university\'s admissions rollout campaign, representing the School of Design.'
  }
];

export type PortfolioCategory =
  | 'All'
  | 'Social Media'
  | 'LinkedIn'
  | 'Graphic Design'
  | 'Short-Form Video'
  | 'Personal Branding'
  | 'Digital Presence';

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  tagline: string;
  shortDescription: string;
  expandedIntro: string;
  deliverables: string[];
  idealFor: string;
  icon: 'share2' | 'sparkles' | 'palette' | 'userCheck' | 'compass' | 'shieldCheck';
  accentBg: string;
}

export interface ApproachCard {
  id: string;
  number: string;
  title: string;
  description: string;
  expandedDetail: string;
  icon: 'sparkle' | 'heart' | 'layers';
}

export interface SkillCategory {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  icon: 'palette' | 'users' | 'trendingUp';
  skills: {
    name: string;
    detail: string;
  }[];
}

export interface ExperienceItem {
  id: string;
  organization: string;
  role: string;
  period: string;
  location: string;
  tag: string;
  summary: string;
  highlights: string[];
  responsibilities: string[];
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  period: string;
  note: string;
}

export interface PortfolioProject {
  id: string;
  title: string;
  category: Exclude<PortfolioCategory, 'All'>;
  badge: 'Concept Project' | 'Sample Concept';
  image: string;
  aspect: 'landscape' | 'portrait' | 'wide';
  summary: string;
  challenge: string;
  approach: string;
  tools: string[];
  deliverables: string[];
}

export const SITE_CONFIG = {
  name: 'Sehaj Kaur',
  monogram: 'SK',
  brandScript: 'sehaj.',
  title: 'Social Media Manager, Content Creator & Brand Presence Strategist',
  location: 'Faridabad, Haryana, India',
  availability: 'Available for Select Projects & Opportunities',
  email: 'workwithsehajj@gmail.com',
  phoneDisplay: '+91 7217809587',
  phoneHref: '+917217809587',
  linkedinUrl: 'https://www.linkedin.com/in/sehaj-kaur-8226a830a/',
  linkedinHandle: 'linkedin.com/in/sehaj-kaur-8226a830a',
  /**
   * Exact uploaded portrait photograph of Sehaj Kaur (converted losslessly to WebP).
   */
  heroPortraitSrc: '/images/sehaj-intro.webp',
  heroPortraitFallback: '/images/sehaj-intro-orig.jpg',
  heroPortraitAlt: 'Portrait of Sehaj Kaur standing in a peaceful pine forest courtyard',
  /**
   * Optional: paste a Formspree or Web3Forms endpoint to submit directly.
   * When empty, the form validates and opens a pre-filled email draft gracefully.
   */
  formEndpoint: '',
};

export const MARQUEE_DISCIPLINES = [
  'Social Media Management',
  'Content Creation',
  'Graphic Design',
  'Personal Branding',
  'LinkedIn Presence',
  'Digital Visibility',
  'Google Business Profile',
  'AEO & GEO Guidance',
  'Brand Communication',
  'Editorial Storytelling',
];

export const ABOUT_PARAGRAPHS = [
  "Hi, I'm Sehaj Kaur, a creative professional passionate about helping brands and individuals establish a strong and meaningful digital presence.",
  'My experience spans social media management, content development, graphic design, professional branding and digital visibility.',
  'At Chamberly, I worked with solo practitioners, law firms and senior professionals, collaborating with design, content and technology teams to deliver websites, LinkedIn content, practice information and Google Business Profiles.',
  'I also bring over two years of teaching experience, which strengthened my ability to communicate complex ideas clearly and adapt content to different audiences.',
  "I believe that a strong digital presence is not just about looking good. It's about communicating the right message to the right audience.",
];

export const GET_TO_KNOW_ME = {
  quickFacts: [
    { label: 'Based in', value: 'Faridabad, Haryana, India' },
    { label: 'Working Style', value: 'Collaborative, structured & audience-led' },
    { label: 'Currently Studying', value: 'B.Com (Hons), University of Delhi' },
    { label: 'Open To', value: 'Remote & On-site Creative Roles and Projects' },
  ],
  note: 'Whether I am structuring a LinkedIn content plan for a senior practitioner or designing a cohesive social carousel in Canva, I always start with one question: will the right person instantly understand and trust what you do?',
  values: [
    'Clear, thoughtful communication over noisy trends',
    'Visual cohesion across every digital touchpoint',
    'Respect for nuance, accuracy, and compliance',
    'Organised delivery that respects your timeline',
  ],
};

export const APPROACH_CARDS: ApproachCard[] = [
  {
    id: 'strategy-creativity',
    number: '01',
    title: 'Strategy Meets Creativity',
    description: 'Combining visual creativity with purposeful communication.',
    expandedDetail:
      'Every creative decision — from palette and layout to headline structure — is anchored in what your brand needs to communicate, so aesthetics always work in service of clarity.',
    icon: 'sparkle',
  },
  {
    id: 'audience-first',
    number: '02',
    title: 'Audience First',
    description: 'Creating content that speaks to the intended audience.',
    expandedDetail:
      'Shaped by over two years of teaching diverse learners, I break down complex ideas into calm, readable content tailored to how your specific audience actually reads and decides.',
    icon: 'heart',
  },
  {
    id: 'consistency-matters',
    number: '03',
    title: 'Consistency Matters',
    description: 'Building a coherent identity across digital platforms.',
    expandedDetail:
      'From LinkedIn posts and social creatives to website copy and Google Business Profiles, a unified voice and visual rhythm builds quiet credibility over time.',
    icon: 'layers',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'social-media-management',
    number: '01',
    title: 'Social Media Management',
    tagline: 'Consistent presence with purposeful voice',
    shortDescription:
      'Thoughtful planning, content development, and brand communication that keep your online presence cohesive and active.',
    expandedIntro:
      'Built for businesses, solo professionals, and growing teams who want to stay visible online with structured, aligned communication rather than ad-hoc posting.',
    deliverables: [
      'Social media content planning',
      'Content development',
      'Brand communication',
      'LinkedIn content',
      'Consistent online presence',
    ],
    idealFor: 'Founders, small businesses, and professionals seeking calm, consistent visibility.',
    icon: 'share2',
    accentBg: 'from-[#F8E9EB] to-[#FFF9F4]',
  },
  {
    id: 'content-creation',
    number: '02',
    title: 'Content Creation',
    tagline: 'Ideas shaped into engaging stories',
    shortDescription:
      'Creative content development and short-form video concepts tailored to hold attention and speak clearly to your audience.',
    expandedIntro:
      'Turning raw thoughts, expertise, and updates into well-structured posts, visual narratives, and mobile-first short-form video content edited cleanly for social channels.',
    deliverables: [
      'Creative content development',
      'Short-form video content',
      'Content structuring',
      'Audience-oriented communication',
      'Visual storytelling',
    ],
    idealFor: 'Brands and creators with strong ideas who want polished, structured storytelling.',
    icon: 'sparkles',
    accentBg: 'from-[#FAF1EA] to-[#FFFFFF]',
  },
  {
    id: 'graphic-design',
    number: '03',
    title: 'Graphic Design',
    tagline: 'Polished visuals aligned to your brand',
    shortDescription:
      'Clean, Canva-based visual creatives and social graphics crafted to communicate clearly and look effortlessly cohesive.',
    expandedIntro:
      'Focused on typographic hierarchy, balanced whitespace, and brand-aligned colour palettes so your feed, presentations, and announcements feel intentionally curated.',
    deliverables: [
      'Canva-based graphic design',
      'Social media creatives',
      'Professional visual content',
      'Brand-aligned designs',
      'Organised visual communication',
    ],
    idealFor: 'Businesses wanting refined, ready-to-publish creatives without visual clutter.',
    icon: 'palette',
    accentBg: 'from-[#F8E9EB] to-[#FFFFFF]',
  },
  {
    id: 'personal-branding',
    number: '04',
    title: 'Personal Branding',
    tagline: 'Real credibility, clearly positioned online',
    shortDescription:
      'Helping individuals and senior professionals translate their experience into a recognizable, credible LinkedIn and digital identity.',
    expandedIntro:
      'Whether you are a practitioner, consultant, or emerging leader, I align your profile narrative, LinkedIn presence, and tone of voice into one coherent digital identity.',
    deliverables: [
      'Professional profile development',
      'LinkedIn presence',
      'Brand positioning',
      'Professional communication',
      'Consistent digital identity',
    ],
    idealFor: 'Solo practitioners, consultants, and professionals building trust online.',
    icon: 'userCheck',
    accentBg: 'from-[#FFFFFF] to-[#F8E9EB]',
  },
  {
    id: 'digital-visibility',
    number: '05',
    title: 'Digital Visibility',
    tagline: 'Clearer discovery across search & profiles',
    shortDescription:
      'Practical profile analysis, Google Business Profile refinement, and AEO/GEO-related optimisation guidance for modern discoverability.',
    expandedIntro:
      'Helping businesses and practices present accurate, structured information so prospective clients can find, understand, and trust them across search and answer-oriented platforms.',
    deliverables: [
      'Google Business Profile',
      'Profile analysis',
      'Search visibility',
      'AEO/GEO-related optimisation guidance',
    ],
    idealFor: 'Service practices and local businesses strengthening search clarity.',
    icon: 'compass',
    accentBg: 'from-[#FAF1EA] to-[#F8E9EB]/70',
  },
  {
    id: 'professional-online-presence',
    number: '06',
    title: 'Professional Online Presence',
    tagline: 'Cohesive, compliant digital foundations',
    shortDescription:
      'End-to-end coordination of practice information, website content, and profile consistency — including BCI Rule 36 checks for legal professionals.',
    expandedIntro:
      'Drawing from multidisciplinary work alongside design and technology teams at Chamberly, this service brings websites, professional profiles, and required compliance notices into alignment.',
    deliverables: [
      'Practice information',
      'Website content coordination',
      'Professional profile consistency',
      'BCI Rule 36-related profile compliance checks for relevant legal professionals',
    ],
    idealFor: 'Solo legal practitioners, law firms, and advisory professionals.',
    icon: 'shieldCheck',
    accentBg: 'from-[#F8E9EB]/80 to-[#FAF1EA]',
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'content-design',
    number: '01',
    title: 'Content & Design',
    subtitle: 'Visual storytelling and clean, audience-ready execution.',
    icon: 'palette',
    skills: [
      { name: 'Canva', detail: 'Branded carousels, social templates & organised visual layouts' },
      { name: 'CapCut', detail: 'Clean short-form video edits, pacing & readable captions' },
      { name: 'Graphic Design', detail: 'Visual hierarchy, colour harmony & editorial compositions' },
      { name: 'Content Development', detail: 'Structuring ideas into engaging posts and narratives' },
      { name: 'Visual Storytelling', detail: 'Cohesive mood, flow & slide-by-slide clarity' },
      { name: 'Short-Form Video Content', detail: 'Mobile-first framing & hook-to-takeaway structure' },
    ],
  },
  {
    id: 'social-branding',
    number: '02',
    title: 'Social & Branding',
    subtitle: 'Building quiet trust and recognisable identity across platforms.',
    icon: 'users',
    skills: [
      { name: 'LinkedIn', detail: 'Thoughtful posts, profile polish & consistent cadence' },
      { name: 'Brand Communication', detail: 'Clear tone, aligned messaging & value articulation' },
      { name: 'Professional Profile Development', detail: 'Translating real-world expertise online' },
      { name: 'Audience Adaptation', detail: 'Adjusting depth and style for distinct readers' },
      { name: 'Educational Content Structuring', detail: 'Simplifying complex topics with clarity' },
    ],
  },
  {
    id: 'digital-marketing',
    number: '03',
    title: 'Digital Marketing',
    subtitle: 'Helping people discover and understand your presence online.',
    icon: 'trendingUp',
    skills: [
      { name: 'Google Business Profile', detail: 'Accurate, cohesive local profile presentation' },
      { name: 'AEO', detail: 'Answer-Engine Optimisation awareness & structured clarity' },
      { name: 'GEO Guidance', detail: 'Generative Engine Optimisation-aware content structure' },
      { name: 'Search Visibility', detail: 'Clear, discoverable practice & service phrasing' },
      { name: 'Online Profile Analysis', detail: 'Consistency reviews across web & social touchpoints' },
      { name: 'Website Content Coordination', detail: 'Collaborating across design & tech teams' },
    ],
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'chamberly',
    organization: 'Chamberly',
    role: 'Practice Growth Consultant',
    period: 'September 2026 – October 2026',
    location: 'Faridabad, Haryana, India',
    tag: '7-Day Delivery Cycle · Multidisciplinary',
    summary:
      'Partnered with solo practitioners, law firms, and senior legal professionals inside a structured seven-day delivery cycle — coordinating across design, content, and technology teams.',
    highlights: [
      '7-day structured delivery cycle',
      'Cross-functional design & tech collaboration',
      'BCI Rule 36-related profile compliance checks',
    ],
    responsibilities: [
      'Delivered LinkedIn posts and clear practice information tailored to legal professionals and law firms.',
      'Collaborated with design and technology teams on website content coordination and presentation.',
      'Worked on Google Business Profiles to support accurate, cohesive local search visibility.',
      'Conducted BCI Rule 36-related profile compliance checks, including required notices.',
      'Shared search visibility fundamentals and AEO/GEO-related optimisation guidance with clients.',
    ],
  },
  {
    id: 'doable-india',
    organization: 'DoAble India Enterprises',
    role: 'Private Tutor',
    period: 'July 2023 – October 2025',
    location: 'Faridabad, Haryana, India',
    tag: '2+ Years · Communication & Structuring',
    summary:
      'Taught students from Classes 3–8 for over two years — developing tailored lesson structures and clear explanations that directly underpin how I simplify ideas for digital audiences today.',
    highlights: [
      'Over 2 years of teaching experience',
      'Classes 3–8 personalised learning plans',
      'Clear, structured audience adaptation',
    ],
    responsibilities: [
      'Planned customised learning schedules adapted to each student’s pace and comprehension style.',
      'Taught Mathematics, English, Science, and Social Studies with structured clarity.',
      'Translated complex concepts into approachable, easy-to-follow explanations.',
      'Maintained regular, thoughtful communication and consistent progress follow-ups.',
    ],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: 'university-of-delhi',
    institution: 'University of Delhi',
    degree: 'Bachelor of Commerce (Honours)',
    period: 'September 2025 – July 2028',
    note: 'Undergraduate Studies · Commerce & Business Foundations',
  },
  {
    id: 'kl-mehta',
    institution: 'KL Mehta Dayanand Senior Secondary School',
    degree: 'Senior Secondary — Commerce',
    period: 'April 2022 – March 2024',
    note: 'Higher Secondary Education · Commerce Stream',
  },
];

export const PORTFOLIO_CATEGORIES: PortfolioCategory[] = [
  'All',
  'Social Media',
  'LinkedIn',
  'Graphic Design',
  'Short-Form Video',
  'Personal Branding',
  'Digital Presence',
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'editorial-carousel-series',
    title: 'Editorial Carousel Series',
    category: 'Social Media',
    badge: 'Concept Project',
    image: '/images/portfolio-social.jpg',
    aspect: 'landscape',
    summary:
      'A multi-slide Instagram carousel framework built with calm whitespace, warm editorial typography, and clear visual pacing.',
    challenge:
      'Service brands often lose readers on slide two when educational posts feel crowded or visually inconsistent.',
    approach:
      'Created a modular blush-and-ivory slide rhythm combining a crisp hook, bite-sized middle frames, and a soft conversational closing takeaway.',
    tools: ['Canva', 'Content Structuring', 'Brand Communication'],
    deliverables: [
      'Modular carousel slide hierarchy',
      'Caption voice and flow direction',
      'Cohesive grid-preview aesthetic',
    ],
  },
  {
    id: 'linkedin-thought-leadership',
    title: 'Executive LinkedIn Content System',
    category: 'LinkedIn',
    badge: 'Sample Concept',
    image: '/images/portfolio-linkedin.jpg',
    aspect: 'landscape',
    summary:
      'Structured LinkedIn post and document-deck direction designed to turn specialised expertise into approachable professional insights.',
    challenge:
      'Senior professionals frequently have deep credibility offline that does not translate clearly into readable LinkedIn content.',
    approach:
      'Paired calm editorial slide layouts with concise narrative hooks and topic pillars tailored to each professional audience.',
    tools: ['LinkedIn', 'Canva', 'Audience Adaptation'],
    deliverables: [
      'Content pillar framework',
      'Mobile-first document layout concept',
      'Consistent professional tone guide',
    ],
  },
  {
    id: 'minimalist-campaign-prints',
    title: 'Minimalist Visual Campaign Series',
    category: 'Graphic Design',
    badge: 'Concept Project',
    image: '/images/portfolio-graphic.jpg',
    aspect: 'portrait',
    summary:
      'Layered poster and announcement compositions balancing soft blush paper tones, dusty rose accents, and generous negative space.',
    challenge:
      'Promotional graphics often feel loud or overly salesy, clashing with refined feminine and boutique brand positioning.',
    approach:
      'Used arch motifs, restrained serif-and-sans pairings, and subtle plum contrast to convey warmth and sophistication at a glance.',
    tools: ['Canva', 'Graphic Design', 'Visual Storytelling'],
    deliverables: [
      'Editorial announcement visual direction',
      'Layered arch composition system',
      'Palette pairing in ivory, blush & berry',
    ],
  },
  {
    id: 'short-form-reel-concept',
    title: 'Short-Form Reel Storyboard & Edit',
    category: 'Short-Form Video',
    badge: 'Sample Concept',
    image: '/images/portfolio-video.jpg',
    aspect: 'landscape',
    summary:
      'A mobile-first pacing and storyboard concept showing how calm transitions and readable captions elevate short-form video.',
    challenge:
      'Vertical reels can feel chaotic when hooks, framing, and caption placement are improvised during editing.',
    approach:
      'Mapped shot order, visual breathing room, and clean on-screen caption rhythm before moving into CapCut assembly.',
    tools: ['CapCut', 'Short-Form Video', 'Content Development'],
    deliverables: [
      'Hook & storyboard frame sequence',
      'On-screen caption readability plan',
      'Soft atmospheric pacing guide',
    ],
  },
  {
    id: 'tactile-personal-brand-kit',
    title: 'Tactile Personal Brand Identity',
    category: 'Personal Branding',
    badge: 'Concept Project',
    image: '/images/portfolio-brand.jpg',
    aspect: 'portrait',
    summary:
      'A cohesive personal branding direction uniting colour swatches, stationery tone, and digital profile cues into one memorable identity.',
    challenge:
      'Independent professionals often show up with mismatched colours, bios, and visuals across LinkedIn, websites, and presentations.',
    approach:
      'Defined an intimate editorial palette, refined monogram cue, and consistent communication standards across every touchpoint.',
    tools: ['Canva', 'Personal Branding', 'Brand Communication'],
    deliverables: [
      'Curated blush, berry & plum colour palette',
      'Stationery & digital touchpoint moodboard',
      'Consistent profile positioning direction',
    ],
  },
  {
    id: 'digital-presence-framework',
    title: 'Professional Digital Presence Blueprint',
    category: 'Digital Presence',
    badge: 'Sample Concept',
    image: '/images/portfolio-web.jpg',
    aspect: 'wide',
    summary:
      'An integrated website content layout, Google Business Profile clarity checklist, and AEO/GEO-aware FAQ communication framework.',
    challenge:
      'Clients searching for trusted professionals need accurate, clear practice information wherever they discover a brand first.',
    approach:
      'Aligned website section structure with Google Business Profile accuracy, search-friendly phrasing, and structured professional details.',
    tools: ['Google Business Profile', 'AEO & GEO Guidance', 'Website Coordination'],
    deliverables: [
      'Practice information hierarchy blueprint',
      'Online profile consistency checklist',
      'Search & AEO/GEO clarity guidance',
    ],
  },
];

import { QUESTIONS } from '../data/questions';
import {
  Class10Recommendations,
  Class12Recommendations,
  Class12Stream,
  DegreeRecommendation,
  EntranceExam,
  JobRoleRecommendation,
  ReportRecommendations,
  RoadmapStep,
  StarterSkill,
  StreamRecommendation,
  StudentProfile,
  TraitKey,
  TraitScores,
} from '../types/assessment';

const ALL_TRAITS: TraitKey[] = ['R', 'I', 'A', 'S', 'E', 'C'];

export function computeTraitScores(answers: Record<number, number>): TraitScores {
  const sums: Record<TraitKey, number> = { R: 0, I: 0, A: 0, S: 0, E: 0, C: 0 };
  const counts: Record<TraitKey, number> = { R: 0, I: 0, A: 0, S: 0, E: 0, C: 0 };

  for (const q of QUESTIONS) {
    const val = answers[q.id];
    if (typeof val === 'number' && val >= 1 && val <= 5) {
      sums[q.trait] += val;
      counts[q.trait] += 1;
    }
  }

  const normalized = {} as TraitScores;
  for (const key of ALL_TRAITS) {
    const count = counts[key];
    if (count === 0) {
      normalized[key] = 0;
      continue;
    }
    const minPossible = count * 1;
    const maxPossible = count * 5;
    const pct = ((sums[key] - minPossible) / (maxPossible - minPossible)) * 100;
    normalized[key] = Math.round(pct);
  }

  return normalized;
}

export function getSortedTraits(scores: TraitScores): Array<{ key: TraitKey; score: number }> {
  return ALL_TRAITS.map((key) => ({ key, score: scores[key] })).sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    return ALL_TRAITS.indexOf(a.key) - ALL_TRAITS.indexOf(b.key);
  });
}

const PERSONA_MAP: Record<string, { title: string; summary: string }> = {
  RI: {
    title: 'The Systems Builder',
    summary: 'You combine analytical curiosity with hands-on execution, thriving where engineering, technology, and tangible problem-solving meet.',
  },
  RA: {
    title: 'The Craft Technologist',
    summary: 'You love shaping physical or digital products with both technical precision and an eye for form, usability, and design.',
  },
  RS: {
    title: 'The Applied Mentor',
    summary: 'Practical, grounded, and people-aware—you excel when using technical or physical skills to directly help others.',
  },
  RE: {
    title: 'The Venture Engineer',
    summary: 'Action-oriented and resourceful, you like building real solutions and leading teams to ship ambitious projects.',
  },
  RC: {
    title: 'The Precision Operator',
    summary: 'You bring structure, reliability, and technical discipline to complex systems, operations, and quality-driven work.',
  },
  IA: {
    title: 'The Visionary Architect',
    summary: 'You bridge deep analytical thinking with original creativity—ideal for research-driven design, product innovation, and frontier tech.',
  },
  IS: {
    title: 'The Empathetic Researcher',
    summary: 'You pair scientific inquiry with genuine care for human impact, thriving in medicine, psychology, ed-tech, and social research.',
  },
  IE: {
    title: 'The Strategic Analyst',
    summary: 'Sharp, inquisitive, and decisive—you turn data, logic, and evidence into high-leverage business or policy decisions.',
  },
  IC: {
    title: 'The Quantitative Specialist',
    summary: 'Methodical and deeply logical, you excel in data science, actuarial modeling, software systems, and structured investigation.',
  },
  AS: {
    title: 'The Storyteller & Educator',
    summary: 'Expressive and empathetic, you connect ideas with people through media, communication, design, and human-centered teaching.',
  },
  AE: {
    title: 'The Creative Director',
    summary: 'Bold, imaginative, and persuasive—you thrive leading creative ventures, brand strategy, product design, and media.',
  },
  AC: {
    title: 'The Structured Designer',
    summary: 'You balance aesthetic originality with clean execution—great for UI/UX systems, architecture, and editorial production.',
  },
  SE: {
    title: 'The Community Leader',
    summary: 'Warm, articulate, and motivating, you rally people around shared goals in management, law, public policy, and social impact.',
  },
  SC: {
    title: 'The Trusted Coordinator',
    summary: 'Dependable and supportive, you keep people and organizations running smoothly through counseling, HR, healthcare, or operations.',
  },
  EC: {
    title: 'The Executive Strategist',
    summary: 'Goal-driven and organized, you excel in finance, corporate strategy, consulting, and scaling structured organizations.',
  },
};

export function getPersona(topTwo: [TraitKey, TraitKey]): { title: string; summary: string } {
  const [a, b] = topTwo;
  const direct = PERSONA_MAP[`${a}${b}`];
  if (direct) return direct;
  const reversed = PERSONA_MAP[`${b}${a}`];
  if (reversed) return reversed;
  return {
    title: 'The Balanced Explorer',
    summary: 'Your profile spans multiple strengths, giving you flexibility across analytical, creative, and collaborative career paths.',
  };
}

function weightedMatch(scores: TraitScores, weights: Partial<Record<TraitKey, number>>): number {
  let totalWeight = 0;
  let weightedSum = 0;
  for (const [k, w] of Object.entries(weights) as Array<[TraitKey, number]>) {
    totalWeight += w;
    weightedSum += scores[k] * w;
  }
  if (totalWeight === 0) return 50;
  return Math.min(98, Math.max(42, Math.round(weightedSum / totalWeight)));
}

const STREAM_CATALOG: Array<{
  name: StreamRecommendation['name'];
  weights: Partial<Record<TraitKey, number>>;
  tagline: string;
  subjectFit: string[];
  whyItFits: string;
}> = [
  {
    name: 'PCM',
    weights: { I: 0.45, R: 0.35, C: 0.2 },
    tagline: 'Physics, Chemistry & Mathematics — Engineering, Computing & Quantitative Sciences',
    subjectFit: [
      'Mathematics & Physics as core analytical anchors',
      'Computer Science / Coding elective for software & AI readiness',
      'Strong alignment with logical deduction and system building',
    ],
    whyItFits: 'High Investigative and Realistic drive makes you well-suited for engineering, data, architecture, and technology.',
  },
  {
    name: 'PCB',
    weights: { I: 0.45, S: 0.4, R: 0.15 },
    tagline: 'Physics, Chemistry & Biology — Medicine, Life Sciences & Healthcare',
    subjectFit: [
      'Biology & Chemistry for clinical, biotech, and life-science depth',
      'Psychology or Applied Maths as a versatile 5th subject',
      'Blends scientific curiosity with direct human well-being',
    ],
    whyItFits: 'Your mix of Investigative curiosity and Social empathy aligns with medicine, biotechnology, and allied health.',
  },
  {
    name: 'Commerce w/ Maths',
    weights: { E: 0.35, C: 0.35, I: 0.3 },
    tagline: 'Accountancy, Economics, Business Studies & Mathematics — Finance & Analytics',
    subjectFit: [
      'Core/Applied Mathematics unlocks Economics (Hons), Finance & Actuarial paths',
      'Accountancy & Business Studies for corporate and startup fluency',
      'Ideal bridge between quantitative rigor and business leadership',
    ],
    whyItFits: 'Strong Enterprising, Conventional, and analytical traits fit investment, consulting, fintech, and management.',
  },
  {
    name: 'Commerce w/o Maths',
    weights: { E: 0.45, C: 0.35, S: 0.2 },
    tagline: 'Accountancy, Business Studies, Economics & Entrepreneurship',
    subjectFit: [
      'Business Studies & Entrepreneurship for venture and brand building',
      'Accountancy & Economics for commercial and financial literacy',
      'Pair with Legal Studies, IP, or Marketing for broader career options',
    ],
    whyItFits: 'Your Enterprising initiative and structured execution fit business management, law, marketing, and operations.',
  },
  {
    name: 'Humanities',
    weights: { A: 0.4, S: 0.35, E: 0.25 },
    tagline: 'Psychology, Economics, Political Science, Sociology & Design/Media',
    subjectFit: [
      'Psychology, Political Science, or Sociology for human & policy insight',
      'Economics or Legal Studies to keep corporate and law doors wide open',
      'Fine Arts / Media Studies for creative and design portfolios',
    ],
    whyItFits: 'High Artistic, Social, or Enterprising scores thrive in law, design, psychology, public policy, and media.',
  },
  {
    name: 'Diploma/Vocational',
    weights: { R: 0.5, A: 0.25, C: 0.25 },
    tagline: 'Applied Engineering, UI/UX, Digital Media & Skill-First Polytechnic Tracks',
    subjectFit: [
      'Hands-on lab, workshop, and studio-first curriculum after Class 10',
      'Early portfolio and industry certification readiness',
      'Direct lateral-entry pathway to B.Tech or specialized studio degrees',
    ],
    whyItFits: 'Strong Realistic and practical execution traits flourish in applied, project-based learning environments.',
  },
];

export function buildClass10Recommendations(scores: TraitScores): Class10Recommendations {
  const ranked = STREAM_CATALOG.map((item) => ({
    name: item.name,
    matchPercent: weightedMatch(scores, item.weights),
    tagline: item.tagline,
    subjectFit: item.subjectFit,
    whyItFits: item.whyItFits,
  })).sort((a, b) => b.matchPercent - a.matchPercent);

  const topTwo = ranked.slice(0, 2);
  const primaryStream = topTwo[0].name;

  const roadmap: RoadmapStep[] = [
    {
      phase: 'Class 11 · Term 1',
      title: `Lock Your ${primaryStream} Subject Combination`,
      actions: [
        'Choose a 5th/6th elective that keeps high-value college doors open (e.g., Maths, CS, Psychology, or Economics).',
        'Build a weekly study rhythm: 70% school fundamentals, 30% curiosity projects or Olympiad prep.',
      ],
    },
    {
      phase: 'Class 11 · Term 2',
      title: 'Explore Through Real Projects & Shadowing',
      actions: [
        'Complete 2 mini-projects aligned with your top traits (coding build, case study, science fair, or design portfolio).',
        'Speak with 2–3 seniors or professionals in your target field to test daily reality vs. hype.',
      ],
    },
    {
      phase: 'Class 12 · Term 1',
      title: 'Shortlist Degrees & Entrance Timelines',
      actions: [
        'Map 5–8 target universities and their entrance exams (CUET, JEE, NEET, CLAT, IPMAT, or NID/UCEED).',
        'Start timed mock tests early while keeping Board exam NCERT/core mastery above 90%.',
      ],
    },
    {
      phase: 'Class 12 · Term 2',
      title: 'Execute Applications & Interview Prep',
      actions: [
        'Balance Board revision with entrance test sprints and portfolio/SOP polishing.',
        'Keep a backup tier of 2–3 strong interdisciplinary degrees so you never rely on a single exam.',
      ],
    },
  ];

  return {
    kind: 'class10',
    topStreams: topTwo,
    roadmap,
  };
}

interface DegreeCatalogItem extends DegreeRecommendation {
  streams: Class12Stream[];
  weights: Partial<Record<TraitKey, number>>;
}

const DEGREE_CATALOG: DegreeCatalogItem[] = [
  // PCM
  { title: 'B.Tech / B.E. in Computer Science & AI', duration: '4 Years', focus: 'Algorithms, software systems, and machine intelligence', streams: ['PCM'], weights: { I: 0.5, R: 0.3, C: 0.2 }, matchPercent: 0 },
  { title: 'B.Tech in Mechanical / Aerospace / Robotics', duration: '4 Years', focus: 'Hardware systems, CAD, physics, and physical prototyping', streams: ['PCM'], weights: { R: 0.55, I: 0.35, C: 0.1 }, matchPercent: 0 },
  { title: 'B.Des / B.Arch (Design & Architecture)', duration: '4–5 Years', focus: 'Spatial, industrial, and digital product design', streams: ['PCM', 'Humanities', 'Commerce'], weights: { A: 0.5, R: 0.25, I: 0.25 }, matchPercent: 0 },
  { title: 'B.Sc. (Hons) Data Science & Mathematics', duration: '3–4 Years', focus: 'Statistical modeling, quantitative finance, and research', streams: ['PCM', 'Commerce'], weights: { I: 0.5, C: 0.35, E: 0.15 }, matchPercent: 0 },
  // PCB
  { title: 'MBBS / Clinical Medicine', duration: '5.5 Years', focus: 'Patient care, diagnostics, and medical practice', streams: ['PCB'], weights: { I: 0.45, S: 0.45, R: 0.1 }, matchPercent: 0 },
  { title: 'B.Sc. / B.Tech Biotechnology & Genetics', duration: '3–4 Years', focus: 'Molecular biology, pharma R&D, and bio-engineering', streams: ['PCB', 'PCM'], weights: { I: 0.55, R: 0.25, C: 0.2 }, matchPercent: 0 },
  { title: 'B.Sc. Psychology / Neuroscience', duration: '3–4 Years', focus: 'Human behavior, clinical therapy, and cognitive science', streams: ['PCB', 'Humanities'], weights: { S: 0.45, I: 0.4, A: 0.15 }, matchPercent: 0 },
  { title: 'BPT (Physiotherapy) / Allied Health Sciences', duration: '4.5 Years', focus: 'Rehabilitation, sports medicine, and patient recovery', streams: ['PCB'], weights: { S: 0.5, R: 0.3, I: 0.2 }, matchPercent: 0 },
  // Commerce
  { title: 'B.Com (Hons) / BBA Finance & Accounting', duration: '3–4 Years', focus: 'Corporate finance, auditing, markets, and valuation', streams: ['Commerce', 'PCM'], weights: { C: 0.45, E: 0.35, I: 0.2 }, matchPercent: 0 },
  { title: 'B.A. / B.Sc. (Hons) Economics', duration: '3–4 Years', focus: 'Macroeconomics, econometrics, and policy analysis', streams: ['Commerce', 'Humanities', 'PCM'], weights: { I: 0.45, E: 0.3, C: 0.25 }, matchPercent: 0 },
  { title: 'IPM (Integrated BBA + MBA)', duration: '5 Years', focus: 'General management, strategy, and leadership', streams: ['Commerce', 'Humanities', 'PCM', 'PCB'], weights: { E: 0.5, S: 0.25, C: 0.25 }, matchPercent: 0 },
  // Humanities & Cross-stream
  { title: 'B.A. LL.B. (Hons) Integrated Law', duration: '5 Years', focus: 'Constitutional, corporate, and technology law', streams: ['Humanities', 'Commerce', 'PCM', 'PCB'], weights: { E: 0.4, S: 0.3, I: 0.3 }, matchPercent: 0 },
  { title: 'B.A. (Hons) Media, Journalism & Communication', duration: '3–4 Years', focus: 'Digital storytelling, PR, content strategy, and film', streams: ['Humanities', 'Commerce'], weights: { A: 0.5, E: 0.25, S: 0.25 }, matchPercent: 0 },
  { title: 'B.A. (Hons) Public Policy & International Relations', duration: '3–4 Years', focus: 'Governance, diplomacy, and social impact systems', streams: ['Humanities', 'Commerce'], weights: { S: 0.4, E: 0.35, I: 0.25 }, matchPercent: 0 },
];

interface RoleCatalogItem extends JobRoleRecommendation {
  streams: Class12Stream[];
  weights: Partial<Record<TraitKey, number>>;
}

const ROLE_CATALOG: RoleCatalogItem[] = [
  { title: 'Software & AI Engineer', domain: 'Technology', streams: ['PCM'], weights: { I: 0.5, R: 0.3, C: 0.2 }, matchPercent: 0 },
  { title: 'Product Designer (UI/UX)', domain: 'Design & Tech', streams: ['PCM', 'Humanities', 'Commerce', 'PCB'], weights: { A: 0.45, I: 0.3, S: 0.25 }, matchPercent: 0 },
  { title: 'Data Scientist / Quant Analyst', domain: 'Analytics', streams: ['PCM', 'Commerce'], weights: { I: 0.55, C: 0.3, R: 0.15 }, matchPercent: 0 },
  { title: 'Product Manager', domain: 'Tech & Strategy', streams: ['PCM', 'Commerce', 'Humanities', 'PCB'], weights: { E: 0.4, I: 0.3, S: 0.3 }, matchPercent: 0 },
  { title: 'Robotics / Hardware Engineer', domain: 'Engineering', streams: ['PCM'], weights: { R: 0.55, I: 0.35, C: 0.1 }, matchPercent: 0 },
  { title: 'Physician / Clinical Specialist', domain: 'Healthcare', streams: ['PCB'], weights: { I: 0.45, S: 0.45, R: 0.1 }, matchPercent: 0 },
  { title: 'Biotech Research Scientist', domain: 'Life Sciences', streams: ['PCB', 'PCM'], weights: { I: 0.6, R: 0.25, C: 0.15 }, matchPercent: 0 },
  { title: 'Clinical / Organizational Psychologist', domain: 'Behavioral Science', streams: ['PCB', 'Humanities'], weights: { S: 0.5, I: 0.35, A: 0.15 }, matchPercent: 0 },
  { title: 'Investment Banker / Financial Analyst', domain: 'Finance', streams: ['Commerce', 'PCM'], weights: { C: 0.4, E: 0.4, I: 0.2 }, matchPercent: 0 },
  { title: 'Management Consultant', domain: 'Strategy', streams: ['Commerce', 'Humanities', 'PCM', 'PCB'], weights: { E: 0.45, I: 0.35, S: 0.2 }, matchPercent: 0 },
  { title: 'Chartered Accountant / Risk Auditor', domain: 'Accounting', streams: ['Commerce'], weights: { C: 0.6, I: 0.25, E: 0.15 }, matchPercent: 0 },
  { title: 'Corporate / Tech Lawyer', domain: 'Law', streams: ['Humanities', 'Commerce', 'PCM', 'PCB'], weights: { E: 0.4, I: 0.35, S: 0.25 }, matchPercent: 0 },
  { title: 'Brand Strategist & Creative Lead', domain: 'Media & Marketing', streams: ['Humanities', 'Commerce'], weights: { A: 0.45, E: 0.35, S: 0.2 }, matchPercent: 0 },
  { title: 'Public Policy & Impact Researcher', domain: 'Governance', streams: ['Humanities', 'Commerce', 'PCB'], weights: { S: 0.4, I: 0.35, E: 0.25 }, matchPercent: 0 },
];

const STREAM_EXAMS: Record<Class12Stream, EntranceExam[]> = {
  PCM: [
    { name: 'JEE Main & Advanced', target: 'IITs, NITs & Top Engineering Colleges', timing: 'Jan & Apr' },
    { name: 'BITSAT / VITEEE / MET', target: 'Premier Private Tech Universities', timing: 'Apr – May' },
    { name: 'UCEED / CUET-UG', target: 'Design (IITs) & Central Universities', timing: 'Jan / May' },
  ],
  PCB: [
    { name: 'NEET-UG', target: 'MBBS, BDS, AYUSH & Allied Medical', timing: 'May' },
    { name: 'IAT (IISER) / NEST', target: 'Pure & Biological Research Institutes', timing: 'May – Jun' },
    { name: 'CUET-UG', target: 'Central Universities (Biotech, Psych, Life Sci)', timing: 'May' },
  ],
  Commerce: [
    { name: 'CUET-UG', target: 'DU (SRCC, Stephens), BHU & Central Univs', timing: 'May' },
    { name: 'IPMAT (IIM Indore / Rohtak)', target: '5-Year Integrated Management Programs', timing: 'May' },
    { name: 'CA Foundation / CLAT', target: 'Chartered Accountancy or National Law Univs', timing: 'Dec / May' },
  ],
  Humanities: [
    { name: 'CUET-UG', target: 'DU, JNU, TISS & Central Liberal Arts Univs', timing: 'May' },
    { name: 'CLAT / AILET', target: 'National Law Universities (NLUs)', timing: 'Dec' },
    { name: 'NID DAT / UCEED / IPMAT', target: 'Design Schools & Integrated Management', timing: 'Dec – May' },
  ],
};

const TRAIT_STARTER_SKILLS: Record<TraitKey, StarterSkill> = {
  R: {
    name: 'Rapid Prototyping & Tooling',
    why: 'Turns your hands-on instinct into tangible proof of skill.',
    firstStep: 'Build one small end-to-end hardware, CAD, or working web/automation project in 14 days.',
  },
  I: {
    name: 'Structured Data Analysis (Python / Sheets)',
    why: 'Amplifies your analytical edge across tech, science, and finance.',
    firstStep: 'Pick a real public dataset and publish a 1-page visual insight summary.',
  },
  A: {
    name: 'Visual Storytelling & Figma Basics',
    why: 'Makes your creative ideas immediately communicable and portfolio-ready.',
    firstStep: 'Redesign an everyday app screen or create a 3-slide visual case study.',
  },
  S: {
    name: 'Active Listening & Structured Communication',
    why: 'Multiplies your impact in leadership, healthcare, teaching, and teams.',
    firstStep: 'Lead a peer study session or volunteer to mentor juniors once a week.',
  },
  E: {
    name: 'Pitching & Problem Framing',
    why: 'Helps you rally people, win competitions, and turn ideas into initiatives.',
    firstStep: 'Write a 1-page problem-solution brief and present it in under 3 minutes.',
  },
  C: {
    name: 'Financial & Workflow Modeling',
    why: 'Builds precision and reliability valued in every high-trust role.',
    firstStep: 'Create a clean monthly budget or project tracker using formulas and checks.',
  },
};

export function buildClass12Recommendations(
  scores: TraitScores,
  stream: Class12Stream,
  topTwo: [TraitKey, TraitKey]
): Class12Recommendations {
  const topDegrees = DEGREE_CATALOG.filter((d) => d.streams.includes(stream))
    .map((d) => ({
      title: d.title,
      duration: d.duration,
      focus: d.focus,
      matchPercent: weightedMatch(scores, d.weights),
    }))
    .sort((a, b) => b.matchPercent - a.matchPercent)
    .slice(0, 4);

  const topRoles = ROLE_CATALOG.filter((r) => r.streams.includes(stream))
    .map((r) => ({
      title: r.title,
      domain: r.domain,
      matchPercent: weightedMatch(scores, r.weights),
    }))
    .sort((a, b) => b.matchPercent - a.matchPercent)
    .slice(0, 6);

  return {
    kind: 'class12',
    topDegrees,
    topRoles,
    entranceExams: STREAM_EXAMS[stream],
    starterSkills: [TRAIT_STARTER_SKILLS[topTwo[0]], TRAIT_STARTER_SKILLS[topTwo[1]]],
  };
}

export function buildRecommendations(
  scores: TraitScores,
  profile: StudentProfile,
  topTwo: [TraitKey, TraitKey]
): ReportRecommendations {
  if (profile.classLevel === 10) {
    return buildClass10Recommendations(scores);
  }
  return buildClass12Recommendations(scores, profile.currentStream ?? 'PCM', topTwo);
}

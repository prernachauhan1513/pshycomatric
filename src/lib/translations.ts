import { Language } from './i18n';

export const UI_TEXT: Record<
  Language,
  {
    subtitle: string;
    cloudOffline: string;
    cloudOfflineTitle: string;
    cloudOnline: string;
    badgeProfile: string;
    heroTitle: string;
    heroSubtitle: string;
    draftFound: (count: number) => string;
    draftSub: string;
    reset: string;
    resume: string;
    yourName: string;
    optional: string;
    namePlaceholder: string;
    currentClass: string;
    class10: string;
    class10Desc: string;
    class12: string;
    class12Desc: string;
    currentStream: string;
    startAssessment: string;
    questionOf: (curr: number, total: number) => string;
    percentComplete: (pct: number) => string;
    dimensionSuffix: string;
    back: string;
    profile: string;
    next: string;
    generateReport: string;
    keyboardTip: string;
    analyzingTitle: string;
    analyzingStages: string[];
    reportId: string;
    generated: string;
    savedLocally: string;
    shareLink: string;
    copiedLink: string;
    printPdf: string;
    retakeTest: string;
    streamFinder: string;
    preparedFor: (name: string) => string;
    primaryPersona: string;
    dominantTrait: (rank: number) => string;
    radarTitle: string;
    radarSub: string;
    barTitle: string;
    barSub: string;
    scoreLabel: string;
    class10StreamsTitle: string;
    bestFit: (rank: number) => string;
    matchLabel: string;
    subjectFitTitle: string;
    roadmapTitle: string;
    class12DegreesTitle: (stream: string) => string;
    matchBadge: (pct: number) => string;
    class12RolesTitle: string;
    class12ExamsTitle: string;
    class12SkillsTitle: string;
    firstStepLabel: string;
    loadingReport: string;
    reportNotFound: string;
    reportNotFoundDesc: (id: string) => string;
    takeNewAssessment: string;
  }
> = {
  en: {
    subtitle: 'Psychometric Career Assessment · Class 10 & 12',
    cloudOffline: 'Cloud save offline',
    cloudOfflineTitle: 'Supabase env vars not configured — saving reports locally in your browser',
    cloudOnline: 'Cloud sync active',
    badgeProfile: '20-Question RIASEC Aptitude & Interest Profile',
    heroTitle: 'Discover your best-fit academic & career path',
    heroSubtitle:
      'Built specifically for Class 10 stream selection and Class 12 degree & career planning. Takes about 4 minutes.',
    draftFound: (count) => `Unfinished assessment found (${count}/20 answered)`,
    draftSub: 'Pick up right where you left off, or start fresh below.',
    reset: 'Reset',
    resume: 'Resume',
    yourName: 'Your Name',
    optional: '(optional)',
    namePlaceholder: 'e.g., Aarav Sharma',
    currentClass: 'Current Class',
    class10: 'Class 10',
    class10Desc: 'Stream selection & Class 11–12 roadmap',
    class12: 'Class 12',
    class12Desc: 'Top degrees, job roles & entrance exams',
    currentStream: 'Current Stream',
    startAssessment: 'Start 20-Question Assessment',
    questionOf: (curr, total) => `Question ${curr} of ${total}`,
    percentComplete: (pct) => `${pct}% complete`,
    dimensionSuffix: 'Dimension',
    back: 'Back',
    profile: 'Profile',
    next: 'Next',
    generateReport: 'Generate Report',
    keyboardTip: 'Tip: Press keys 1–5 to rate, Enter/→ for next, ← for back',
    analyzingTitle: 'Analyzing your psychometric profile',
    analyzingStages: [
      'Normalizing your 6 RIASEC aptitude dimensions...',
      'Identifying your top career persona & strengths...',
      'Matching academic streams, degrees & career roles...',
      'Building your visual shareable report...',
    ],
    reportId: 'Report ID',
    generated: 'Generated',
    savedLocally: 'Saved locally in browser',
    shareLink: 'Share Link',
    copiedLink: 'Copied Link',
    printPdf: 'Print / PDF',
    retakeTest: 'Retake Test',
    streamFinder: 'Stream Finder',
    preparedFor: (name) => `Prepared for ${name}`,
    primaryPersona: 'Primary Career Persona',
    dominantTrait: (rank) => `#${rank} Dominant Trait`,
    radarTitle: 'RIASEC Aptitude Radar',
    radarSub: 'Normalized 0–100% profile across all 6 career dimensions',
    barTitle: 'Ranked Trait Breakdown',
    barSub: 'Sorted from strongest to developing aptitude',
    scoreLabel: 'Score',
    class10StreamsTitle: 'Top 2 Recommended Streams After Class 10',
    bestFit: (rank) => `#${rank} Best Fit`,
    matchLabel: 'Match',
    subjectFitTitle: 'Subject Fit Highlights',
    roadmapTitle: 'Your Class 11–12 Action Roadmap',
    class12DegreesTitle: (stream) => `Top 4 Degree Matches (${stream})`,
    matchBadge: (pct) => `${pct}% match`,
    class12RolesTitle: 'Top 6 Career Roles & Match %',
    class12ExamsTitle: '3 Key Entrance Exams',
    class12SkillsTitle: '2 Starter Skills to Build Now',
    firstStepLabel: 'First step:',
    loadingReport: 'Loading psychometric report...',
    reportNotFound: 'Report not found',
    reportNotFoundDesc: (id) =>
      `We couldn’t find a report with ID ${id}. If cloud sync is offline, reports are only accessible in the browser where they were created.`,
    takeNewAssessment: 'Take New Assessment',
  },
  hi: {
    subtitle: 'साइकोमेट्रिक करियर मूल्यांकन · कक्षा 10 और 12',
    cloudOffline: 'क्लाउड सेव ऑफ़लाइन',
    cloudOfflineTitle: 'Supabase कॉन्फ़िगर नहीं है — रिपोर्ट आपके ब्राउज़र में सुरक्षित है',
    cloudOnline: 'क्लाउड सिंक सक्रिय',
    badgeProfile: '20-प्रश्न RIASEC रुचि और योग्यता प्रोफ़ाइल',
    heroTitle: 'अपने लिए सबसे उपयुक्त विषय और करियर पथ खोजें',
    heroSubtitle:
      'विशेष रूप से कक्षा 10 के स्ट्रीम चयन और कक्षा 12 के डिग्री व करियर मार्गदर्शन के लिए। लगभग 4 मिनट लगते हैं।',
    draftFound: (count) => `अधूरा मूल्यांकन मिला (${count}/20 उत्तर दिए गए)`,
    draftSub: 'जहाँ छोड़ा था वहीं से जारी रखें, या नीचे से नया शुरू करें।',
    reset: 'रीसेट',
    resume: 'जारी रखें',
    yourName: 'आपका नाम',
    optional: '(वैकल्पिक)',
    namePlaceholder: 'जैसे, आरव शर्मा',
    currentClass: 'वर्तमान कक्षा',
    class10: 'कक्षा 10',
    class10Desc: 'स्ट्रीम चयन और कक्षा 11–12 रोडमैप',
    class12: 'कक्षा 12',
    class12Desc: 'शीर्ष डिग्री, जॉब रोल्स और प्रवेश परीक्षाएँ',
    currentStream: 'वर्तमान स्ट्रीम',
    startAssessment: '20-प्रश्न मूल्यांकन शुरू करें',
    questionOf: (curr, total) => `प्रश्न ${curr} / ${total}`,
    percentComplete: (pct) => `${pct}% पूर्ण`,
    dimensionSuffix: 'आयाम',
    back: 'पिछला',
    profile: 'प्रोफ़ाइल',
    next: 'अगला',
    generateReport: 'रिपोर्ट बनाएं',
    keyboardTip: 'सुझाव: रेट करने के लिए 1–5 दबाएं, आगे के लिए Enter/→ और पीछे के लिए ← दबाएं',
    analyzingTitle: 'आपकी साइकोमेट्रिक प्रोफ़ाइल का विश्लेषण हो रहा है',
    analyzingStages: [
      'आपके 6 RIASEC योग्यता आयामों का मानकीकरण हो रहा है...',
      'आपका प्रमुख करियर पर्सोना और ताकत पहचानी जा रही है...',
      'उपयुक्त स्ट्रीम, डिग्री और करियर रोल्स का मिलान हो रहा है...',
      'आपकी विज़ुअल शेयर करने योग्य रिपोर्ट तैयार हो रही है...',
    ],
    reportId: 'रिपोर्ट आईडी',
    generated: 'निर्मित',
    savedLocally: 'ब्राउज़र में स्थानीय रूप से सहेजा गया',
    shareLink: 'लिंक शेयर करें',
    copiedLink: 'लिंक कॉपी हो गया',
    printPdf: 'प्रिंट / PDF',
    retakeTest: 'फिर से टेस्ट दें',
    streamFinder: 'स्ट्रीम फाइंडर',
    preparedFor: (name) => `${name} के लिए तैयार`,
    primaryPersona: 'मुख्य करियर पर्सोना',
    dominantTrait: (rank) => `#${rank} प्रमुख गुण`,
    radarTitle: 'RIASEC योग्यता रडार',
    radarSub: 'सभी 6 करियर आयामों में 0–100% मानकीकृत प्रोफ़ाइल',
    barTitle: 'प्रमुख गुणों का क्रमवार विश्लेषण',
    barSub: 'सबसे मजबूत से उभरती हुई योग्यता के क्रम में',
    scoreLabel: 'स्कोर',
    class10StreamsTitle: 'कक्षा 10 के बाद शीर्ष 2 अनुशंसित स्ट्रीम',
    bestFit: (rank) => `#${rank} सर्वश्रेष्ठ विकल्प`,
    matchLabel: 'मिलान',
    subjectFitTitle: 'प्रमुख विषय सुझाव',
    roadmapTitle: 'आपका कक्षा 11–12 एक्शन रोडमैप',
    class12DegreesTitle: (stream) => `शीर्ष 4 डिग्री विकल्प (${stream})`,
    matchBadge: (pct) => `${pct}% मिलान`,
    class12RolesTitle: 'शीर्ष 6 करियर रोल्स और मिलान %',
    class12ExamsTitle: '3 प्रमुख प्रवेश परीक्षाएँ',
    class12SkillsTitle: 'अभी सीखने के लिए 2 शुरुआती कौशल',
    firstStepLabel: 'पहला कदम:',
    loadingReport: 'साइकोमेट्रिक रिपोर्ट लोड हो रही है...',
    reportNotFound: 'रिपोर्ट नहीं मिली',
    reportNotFoundDesc: (id) =>
      `हमें आईडी ${id} वाली कोई रिपोर्ट नहीं मिली। यदि क्लाउड सिंक ऑफ़लाइन है, तो रिपोर्ट केवल उसी ब्राउज़र में खुलती हैं जहाँ वे बनाई गई थीं।`,
    takeNewAssessment: 'नया मूल्यांकन शुरू करें',
  },
};

import { TraitKey } from '../types/assessment';

export const PERSONA_HI: Record<string, { title: string; summary: string }> = {
  RI: {
    title: 'सिस्टम बिल्डर (The Systems Builder)',
    summary: 'आप विश्लेषणात्मक जिज्ञासा और व्यावहारिक कौशल को जोड़ते हैं—जहाँ इंजीनियरिंग, तकनीक और वास्तविक समस्या-समाधान मिलते हैं, वहाँ आप श्रेष्ठ प्रदर्शन करते हैं।',
  },
  RA: {
    title: 'क्राफ्ट टेक्नोलॉजिस्ट (The Craft Technologist)',
    summary: 'आपको तकनीकी सटीकता के साथ-साथ उपयोगिता और सुंदर डिज़ाइन वाले भौतिक या डिजिटल उत्पाद बनाना पसंद है।',
  },
  RS: {
    title: 'व्यावहारिक मार्गदर्शक (The Applied Mentor)',
    summary: 'व्यावहारिक और लोगों के प्रति संवेदनशील—जब आप अपने तकनीकी या व्यावहारिक कौशल से दूसरों की सीधी मदद करते हैं, तो आप सबसे बेहतर करते हैं।',
  },
  RE: {
    title: 'वेंचर इंजीनियर (The Venture Engineer)',
    summary: 'कार्य-उन्मुख और संसाधनशील—आपको वास्तविक समाधान बनाना और महत्वाकांक्षी प्रोजेक्ट्स के लिए टीम का नेतृत्व करना पसंद है।',
  },
  RC: {
    title: 'सटीक ऑपरेटर (The Precision Operator)',
    summary: 'आप जटिल सिस्टम, संचालन और गुणवत्ता-आधारित कार्यों में व्यवस्था, विश्वसनीयता और तकनीकी अनुशासन लाते हैं।',
  },
  IA: {
    title: 'विज़नरी आर्किटेक्ट (The Visionary Architect)',
    summary: 'आप गहरी विश्लेषणात्मक सोच को मौलिक रचनात्मकता से जोड़ते हैं—शोध-आधारित डिज़ाइन, उत्पाद नवाचार और आधुनिक तकनीक के लिए आदर्श।',
  },
  IS: {
    title: 'सहानुभूतिपूर्ण शोधकर्ता (The Empathetic Researcher)',
    summary: 'आप वैज्ञानिक जिज्ञासा के साथ मानवीय प्रभाव की सच्ची परवाह जोड़ते हैं—चिकित्सा, मनोविज्ञान, एड-टेक और सामाजिक शोध में आप चमकते हैं।',
  },
  IE: {
    title: 'रणनीतिक विश्लेषक (The Strategic Analyst)',
    summary: 'तीव्र, जिज्ञासु और निर्णायक—आप डेटा, तर्क और प्रमाण को प्रभावशाली व्यावसायिक या नीतिगत निर्णयों में बदलते हैं।',
  },
  IC: {
    title: 'मात्रात्मक विशेषज्ञ (The Quantitative Specialist)',
    summary: 'व्यवस्थित और अत्यधिक तार्किक—आप डेटा साइंस, एक्चुरियल मॉडलिंग, सॉफ़्टवेयर सिस्टम और गहन विश्लेषण में उत्कृष्ट हैं।',
  },
  AS: {
    title: 'कथाकार और शिक्षक (The Storyteller & Educator)',
    summary: 'अभिव्यक्तिपूर्ण और सहानुभूतिपूर्ण—आप मीडिया, संवाद, डिज़ाइन और मानव-केंद्रित शिक्षण के माध्यम से विचारों को लोगों से जोड़ते हैं।',
  },
  AE: {
    title: 'क्रिएटिव डायरेक्टर (The Creative Director)',
    summary: 'साहसी, कल्पनाशील और प्रभावशाली—आप क्रिएटिव वेंचर्स, ब्रांड रणनीति, प्रोडक्ट डिज़ाइन और मीडिया के नेतृत्व में आगे रहते हैं।',
  },
  AC: {
    title: 'व्यवस्थित डिज़ाइनर (The Structured Designer)',
    summary: 'आप सौंदर्य मौलिकता और सटीक निष्पादन के बीच संतुलन बनाते हैं—UI/UX सिस्टम, आर्किटेक्चर और एडिटोरियल के लिए उपयुक्त।',
  },
  SE: {
    title: 'सामुदायिक नेतृत्वकर्ता (The Community Leader)',
    summary: 'मिलनसार, स्पष्ट वक्ता और प्रेरक—आप प्रबंधन, कानून, लोक नीति और सामाजिक प्रभाव के लिए लोगों को एक साथ लाते हैं।',
  },
  SC: {
    title: 'विश्वसनीय समन्वयक (The Trusted Coordinator)',
    summary: 'भरोसेमंद और सहयोगी—आप काउंसलिंग, HR, स्वास्थ्य सेवा या संचालन के माध्यम से लोगों और संगठनों को सुचारू रूप से चलाते हैं।',
  },
  EC: {
    title: 'कार्यकारी रणनीतिकार (The Executive Strategist)',
    summary: 'लक्ष्य-उन्मुख और संगठित—आप वित्त, कॉर्पोरेट रणनीति, कंसल्टिंग और संगठनों के विस्तार में उत्कृष्ट प्रदर्शन करते हैं।',
  },
};

export function getPersonaHi(topTwo: [TraitKey, TraitKey]): { title: string; summary: string } {
  const [a, b] = topTwo;
  return (
    PERSONA_HI[`${a}${b}`] ??
    PERSONA_HI[`${b}${a}`] ?? {
      title: 'संतुलित अन्वेषक (The Balanced Explorer)',
      summary: 'आपकी प्रोफ़ाइल में कई क्षमताओं का संतुलन है, जो आपको विश्लेषणात्मक, रचनात्मक और सहयोगी करियर विकल्पों में लचीलापन देता है।',
    }
  );
}

export const STREAM_HI: Record<
  string,
  { name: string; tagline: string; whyItFits: string; subjectFit: string[] }
> = {
  PCM: {
    name: 'PCM (गणित विज्ञान)',
    tagline: 'भौतिकी, रसायन और गणित — इंजीनियरिंग, कंप्यूटिंग और मात्रात्मक विज्ञान',
    whyItFits: 'उच्च खोजपूर्ण (Investigative) और यथार्थवादी (Realistic) गुण आपको इंजीनियरिंग, डेटा, आर्किटेक्चर और तकनीक के लिए उपयुक्त बनाते हैं।',
    subjectFit: [
      'मुख्य विश्लेषणात्मक आधार के रूप में गणित और भौतिकी',
      'सॉफ़्टवेयर और AI तैयारी के लिए कंप्यूटर साइंस / कोडिंग वैकल्पिक विषय',
      'तार्किक निष्कर्ष और सिस्टम निर्माण के साथ मजबूत तालमेल',
    ],
  },
  PCB: {
    name: 'PCB (जीव विज्ञान)',
    tagline: 'भौतिकी, रसायन और जीव विज्ञान — चिकित्सा, लाइफ साइंस और स्वास्थ्य सेवा',
    whyItFits: 'आपकी वैज्ञानिक जिज्ञासा और सामाजिक सहानुभूति का मेल चिकित्सा, बायोटेक्नोलॉजी और संबद्ध स्वास्थ्य सेवाओं के अनुकूल है।',
    subjectFit: [
      'क्लिनिकल, बायोटेक और लाइफ-साइंस गहराई के लिए जीव विज्ञान व रसायन',
      '5वें विषय के रूप में मनोविज्ञान या अप्लाइड मैथ्स का लचीला विकल्प',
      'वैज्ञानिक जिज्ञासा के साथ मानवीय भलाई का सीधा जुड़ाव',
    ],
  },
  'Commerce w/ Maths': {
    name: 'कॉमर्स (गणित सहित)',
    tagline: 'लेखाशास्त्र, अर्थशास्त्र, व्यवसाय अध्ययन और गणित — वित्त व एनालिटिक्स',
    whyItFits: 'मजबूत उद्यमी, व्यवस्थित और विश्लेषणात्मक गुण निवेश, कंसल्टिंग, फिनटेक और प्रबंधन के लिए उपयुक्त हैं।',
    subjectFit: [
      'कोर/अप्लाइड गणित से अर्थशास्त्र (ऑनर्स), वित्त और एक्चुरियल के रास्ते खुलते हैं',
      'कॉर्पोरेट और स्टार्टअप समझ के लिए लेखाशास्त्र व व्यवसाय अध्ययन',
      'मात्रात्मक सटीकता और व्यावसायिक नेतृत्व के बीच आदर्श सेतु',
    ],
  },
  'Commerce w/o Maths': {
    name: 'कॉमर्स (बिना गणित)',
    tagline: 'लेखाशास्त्र, व्यवसाय अध्ययन, अर्थशास्त्र और उद्यमिता',
    whyItFits: 'आपकी उद्यमी पहल और व्यवस्थित कार्यशैली व्यवसाय प्रबंधन, कानून, मार्केटिंग और संचालन के लिए उपयुक्त है।',
    subjectFit: [
      'वेंचर और ब्रांड निर्माण के लिए व्यवसाय अध्ययन व उद्यमिता',
      'वाणिज्यिक और वित्तीय साक्षरता के लिए लेखाशास्त्र व अर्थशास्त्र',
      'व्यापक करियर विकल्पों के लिए लीगल स्टडीज़, IP या मार्केटिंग जोड़ें',
    ],
  },
  Humanities: {
    name: 'ह्यूमैनिटीज़ (कला एवं समाजशास्त्र)',
    tagline: 'मनोविज्ञान, अर्थशास्त्र, राजनीति विज्ञान, समाजशास्त्र और डिज़ाइन/मीडिया',
    whyItFits: 'उच्च कलात्मक, सामाजिक या उद्यमी स्कोर कानून, डिज़ाइन, मनोविज्ञान, लोक नीति और मीडिया में चमकते हैं।',
    subjectFit: [
      'मानव और नीतिगत समझ के लिए मनोविज्ञान, राजनीति विज्ञान या समाजशास्त्र',
      'कॉर्पोरेट और कानून के रास्ते खुले रखने के लिए अर्थशास्त्र या लीगल स्टडीज़',
      'क्रिएटिव और डिज़ाइन पोर्टफोलियो के लिए फाइन आर्ट्स / मीडिया स्टडीज़',
    ],
  },
  'Diploma/Vocational': {
    name: 'डिप्लोमा / वोकेशनल',
    tagline: 'अप्लाइड इंजीनियरिंग, UI/UX, डिजिटल मीडिया और कौशल-आधारित पॉलिटेक्निक',
    whyItFits: 'मजबूत यथार्थवादी और व्यावहारिक गुण प्रोजेक्ट-आधारित, कौशल-प्रथम शिक्षा में सबसे तेज़ी से निखरते हैं।',
    subjectFit: [
      'कक्षा 10 के बाद सीधे लैब, वर्कशॉप और स्टूडियो-आधारित पाठ्यक्रम',
      'शुरुआती पोर्टफोलियो और इंडस्ट्री सर्टिफिकेशन की तैयारी',
      'B.Tech या विशेष स्टूडियो डिग्री में लेटरल-एंट्री का सीधा रास्ता',
    ],
  },
};

export const ROADMAP_HI: Array<{ phase: string; title: string; actions: string[] }> = [
  {
    phase: 'कक्षा 11 · टर्म 1',
    title: 'अपना विषय संयोजन पक्का करें',
    actions: [
      'ऐसा 5वाँ/6वाँ वैकल्पिक विषय चुनें जो कॉलेज के बड़े विकल्प खुले रखे (जैसे गणित, CS, मनोविज्ञान या अर्थशास्त्र)।',
      'साप्ताहिक अध्ययन लय बनाएं: 70% स्कूल की बुनियादी समझ, 30% जिज्ञासा प्रोजेक्ट्स या ओलंपियाड तैयारी।',
    ],
  },
  {
    phase: 'कक्षा 11 · टर्म 2',
    title: 'वास्तविक प्रोजेक्ट्स और अनुभव से सीखें',
    actions: [
      'अपने प्रमुख गुणों से जुड़े 2 मिनी-प्रोजेक्ट पूरे करें (कोडिंग बिल्ड, केस स्टडी, साइंस फेयर या डिज़ाइन पोर्टफोलियो)।',
      'अपने पसंदीदा क्षेत्र के 2–3 सीनियर्स या पेशेवरों से बात कर वास्तविक काम को समझें।',
    ],
  },
  {
    phase: 'कक्षा 12 · टर्म 1',
    title: 'डिग्री और प्रवेश परीक्षाओं की समय-सारणी बनाएं',
    actions: [
      '5–8 लक्षित विश्वविद्यालय और उनकी प्रवेश परीक्षाएँ तय करें (CUET, JEE, NEET, CLAT, IPMAT, या NID/UCEED)।',
      'बोर्ड NCERT/मुख्य विषयों में 90%+ की तैयारी के साथ समयबद्ध मॉक टेस्ट शुरू करें।',
    ],
  },
  {
    phase: 'कक्षा 12 · टर्म 2',
    title: 'आवेदन और इंटरव्यू की अंतिम तैयारी',
    actions: [
      'बोर्ड रिवीज़न के साथ प्रवेश परीक्षा अभ्यास और पोर्टफोलियो/SOP को संतुलित करें।',
      'हमेशा 2–3 मजबूत अंतर-विषयक डिग्री विकल्प बैकअप में रखें ताकि एक परीक्षा पर निर्भर न रहना पड़े।',
    ],
  },
];

export const TEXT_TRANSLATIONS_HI: Record<string, string> = {
  // Degrees
  'B.Tech / B.E. in Computer Science & AI': 'B.Tech / B.E. कंप्यूटर साइंस और AI',
  'Algorithms, software systems, and machine intelligence': 'एल्गोरिदम, सॉफ़्टवेयर सिस्टम और मशीन इंटेलिजेंस',
  'B.Tech in Mechanical / Aerospace / Robotics': 'B.Tech मैकेनिकल / एयरोस्पेस / रोबोटिक्स',
  'Hardware systems, CAD, physics, and physical prototyping': 'हार्डवेयर सिस्टम, CAD, भौतिकी और प्रोटोटाइपिंग',
  'B.Des / B.Arch (Design & Architecture)': 'B.Des / B.Arch (डिज़ाइन और आर्किटेक्चर)',
  'Spatial, industrial, and digital product design': 'स्पेशियल, इंडस्ट्रियल और डिजिटल प्रोडक्ट डिज़ाइन',
  'B.Sc. (Hons) Data Science & Mathematics': 'B.Sc. (ऑनर्स) डेटा साइंस और गणित',
  'Statistical modeling, quantitative finance, and research': 'सांख्यिकीय मॉडलिंग, मात्रात्मक वित्त और शोध',
  'MBBS / Clinical Medicine': 'MBBS / क्लिनिकल मेडिसिन',
  'Patient care, diagnostics, and medical practice': 'रोगी देखभाल, निदान और चिकित्सा अभ्यास',
  'B.Sc. / B.Tech Biotechnology & Genetics': 'B.Sc. / B.Tech बायोटेक्नोलॉजी और जेनेटिक्स',
  'Molecular biology, pharma R&D, and bio-engineering': 'आणविक जीव विज्ञान, फार्मा R&D और बायो-इंजीनियरिंग',
  'B.Sc. Psychology / Neuroscience': 'B.Sc. मनोविज्ञान / न्यूरोसाइंस',
  'Human behavior, clinical therapy, and cognitive science': 'मानव व्यवहार, क्लिनिकल थेरेपी और संज्ञानात्मक विज्ञान',
  'BPT (Physiotherapy) / Allied Health Sciences': 'BPT (फिजियोथेरेपी) / संबद्ध स्वास्थ्य विज्ञान',
  'Rehabilitation, sports medicine, and patient recovery': 'पुनर्वास, स्पोर्ट्स मेडिसिन और रोगी स्वास्थ्य लाभ',
  'B.Com (Hons) / BBA Finance & Accounting': 'B.Com (ऑनर्स) / BBA वित्त और लेखा',
  'Corporate finance, auditing, markets, and valuation': 'कॉर्पोरेट वित्त, ऑडिटिंग, बाज़ार और मूल्यांकन',
  'B.A. / B.Sc. (Hons) Economics': 'B.A. / B.Sc. (ऑनर्स) अर्थशास्त्र',
  'Macroeconomics, econometrics, and policy analysis': 'समष्टि अर्थशास्त्र, इकोनोमेट्रिक्स और नीति विश्लेषण',
  'IPM (Integrated BBA + MBA)': 'IPM (एकीकृत BBA + MBA)',
  'General management, strategy, and leadership': 'सामान्य प्रबंधन, रणनीति और नेतृत्व',
  'B.A. LL.B. (Hons) Integrated Law': 'B.A. LL.B. (ऑनर्स) एकीकृत कानून',
  'Constitutional, corporate, and technology law': 'संवैधानिक, कॉर्पोरेट और प्रौद्योगिकी कानून',
  'B.A. (Hons) Media, Journalism & Communication': 'B.A. (ऑनर्स) मीडिया, पत्रकारिता और संचार',
  'Digital storytelling, PR, content strategy, and film': 'डिजिटल स्टोरीटेलिंग, PR, कंटेंट रणनीति और फिल्म',
  'B.A. (Hons) Public Policy & International Relations': 'B.A. (ऑनर्स) लोक नीति और अंतर्राष्ट्रीय संबंध',
  'Governance, diplomacy, and social impact systems': 'शासन, कूटनीति और सामाजिक प्रभाव प्रणाली',
  // Roles
  'Software & AI Engineer': 'सॉफ़्टवेयर और AI इंजीनियर',
  'Product Designer (UI/UX)': 'प्रोडक्ट डिज़ाइनर (UI/UX)',
  'Data Scientist / Quant Analyst': 'डेटा साइंटिस्ट / क्वांट विश्लेषक',
  'Product Manager': 'प्रोडक्ट मैनेजर',
  'Robotics / Hardware Engineer': 'रोबोटिक्स / हार्डवेयर इंजीनियर',
  'Physician / Clinical Specialist': 'चिकित्सक / क्लिनिकल विशेषज्ञ',
  'Biotech Research Scientist': 'बायोटेक शोध वैज्ञानिक',
  'Clinical / Organizational Psychologist': 'क्लिनिकल / संगठनात्मक मनोवैज्ञानिक',
  'Investment Banker / Financial Analyst': 'इन्वेस्टमेंट बैंकर / वित्तीय विश्लेषक',
  'Management Consultant': 'मैनेजमेंट कंसल्टेंट',
  'Chartered Accountant / Risk Auditor': 'चार्टर्ड अकाउंटेंट / रिस्क ऑडिटर',
  'Corporate / Tech Lawyer': 'कॉर्पोरेट / टेक वकील',
  'Brand Strategist & Creative Lead': 'ब्रांड रणनीतिकार और क्रिएटिव लीड',
  'Public Policy & Impact Researcher': 'लोक नीति और प्रभाव शोधकर्ता',
  // Starter skills
  'Rapid Prototyping & Tooling': 'रैपिड प्रोटोटाइपिंग और टूलिंग',
  'Turns your hands-on instinct into tangible proof of skill.': 'आपकी व्यावहारिक क्षमता को कौशल के ठोस प्रमाण में बदलता है।',
  'Build one small end-to-end hardware, CAD, or working web/automation project in 14 days.': '14 दिनों में एक छोटा हार्डवेयर, CAD या काम करने वाला वेब/ऑटोमेशन प्रोजेक्ट बनाएं।',
  'Structured Data Analysis (Python / Sheets)': 'संरचित डेटा विश्लेषण (Python / Sheets)',
  'Amplifies your analytical edge across tech, science, and finance.': 'तकनीक, विज्ञान और वित्त में आपकी विश्लेषणात्मक बढ़त को कई गुना बढ़ाता है।',
  'Pick a real public dataset and publish a 1-page visual insight summary.': 'कोई वास्तविक सार्वजनिक डेटासेट चुनें और 1-पेज का विज़ुअल सारांश तैयार करें।',
  'Visual Storytelling & Figma Basics': 'विज़ुअल स्टोरीटेलिंग और Figma बेसिक्स',
  'Makes your creative ideas immediately communicable and portfolio-ready.': 'आपके रचनात्मक विचारों को तुरंत समझाने योग्य और पोर्टफोलियो के लिए तैयार बनाता है।',
  'Redesign an everyday app screen or create a 3-slide visual case study.': 'किसी रोज़मर्रा के ऐप की स्क्रीन को रीडिज़ाइन करें या 3-स्लाइड की विज़ुअल केस स्टडी बनाएं।',
  'Active Listening & Structured Communication': 'सक्रिय श्रवण और संरचित संवाद',
  'Multiplies your impact in leadership, healthcare, teaching, and teams.': 'नेतृत्व, स्वास्थ्य सेवा, शिक्षण और टीमों में आपके प्रभाव को कई गुना बढ़ाता है।',
  'Lead a peer study session or volunteer to mentor juniors once a week.': 'सप्ताह में एक बार सहपाठियों के अध्ययन सत्र का नेतृत्व करें या जूनियर्स को मार्गदर्शन दें।',
  'Pitching & Problem Framing': 'पिचिंग और समस्या-निर्धारण',
  'Helps you rally people, win competitions, and turn ideas into initiatives.': 'लोगों को जोड़ने, प्रतियोगिताएं जीतने और विचारों को पहल में बदलने में मदद करता है।',
  'Write a 1-page problem-solution brief and present it in under 3 minutes.': '1-पेज का समस्या-समाधान सारांश लिखें और 3 मिनट से कम में प्रस्तुत करें।',
  'Financial & Workflow Modeling': 'वित्तीय और वर्कफ़्लो मॉडलिंग',
  'Builds precision and reliability valued in every high-trust role.': 'हर उच्च-भरोसे वाली भूमिका में सराही जाने वाली सटीकता और विश्वसनीयता विकसित करता है।',
  'Create a clean monthly budget or project tracker using formulas and checks.': 'फ़ॉर्मूले और जांच के साथ एक स्पष्ट मासिक बजट या प्रोजेक्ट ट्रैकर बनाएं।',
};

export function trHi(text: string): string {
  return TEXT_TRANSLATIONS_HI[text] ?? text;
}

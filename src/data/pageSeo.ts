import type { Locale, LocalizedString } from '@/types';

export type SeoPageKey =
  | 'about'
  | 'journey'
  | 'publicLife'
  | 'politicalJourney'
  | 'development'
  | 'ideas'
  | 'devJourney'
  | 'ideals'
  | 'media'
  | 'contact'
  | 'ecard';

export interface PageFaqItem {
  q: LocalizedString;
  a: LocalizedString;
}

export interface PageSeoEntry {
  path: string;
  label: LocalizedString;
  title: LocalizedString;
  description: LocalizedString;
  sectionHeading: LocalizedString;
  summary: LocalizedString;
  facts: LocalizedString[];
  faqs: PageFaqItem[];
  relatedLinks: Array<{ href: string; label: LocalizedString }>;
}

export const pageSeoData: Record<SeoPageKey, PageSeoEntry> = {
  about: {
    path: '/about',
    label: { en: 'About & Biography', hi: 'जीवन परिचय' },
    title: {
      en: 'About Ashish Shukla (Rinku) - Life & Public Service',
      hi: 'आशीष शुक्ला (रिंकू) का जीवन परिचय एवं जनसेवा',
    },
    description: {
      en: 'Read the biography of Ashish Shukla (Rinku), Chairman of Bhagwantnagar Nagar Panchayat, Unnao — grassroots public life, values, and citizen leadership.',
      hi: 'नगर पंचायत भगवंतनगर (उन्नाव) के अध्यक्ष आशीष शुक्ला (रिंकू) का संपूर्ण जीवन परिचय, प्रारंभिक शिक्षा, पारिवारिक मूल्य और जनसेवा की प्रेरणा जानें।',
    },
    sectionHeading: {
      en: 'Biography Overview & Frequently Asked Questions',
      hi: 'जीवन परिचय एवं प्रमुख प्रश्नोत्तर',
    },
    summary: {
      en: 'Key biographical milestones, community roots in Bhagwantnagar, and public service principles of Ashish Shukla ("Rinku").',
      hi: 'आशीष शुक्ला ("रिंकू") के प्रारंभिक जीवन, भगवंतनगर से जुड़ाव और जनसेवा के मूल सिद्धांतों की प्रमाणिक जानकारी।',
    },
    facts: [
      { en: 'Full Name: Ashish Shukla ("Rinku"), Born 26 February 1980', hi: 'पूरा नाम: आशीष शुक्ला ("रिंकू"), जन्म 26 फ़रवरी 1980' },
      { en: 'Education: R. R. B. N. Inter College, Bhagwant Nagar, Unnao', hi: 'शिक्षा: आर. आर. बी. एन. इंटर कॉलेज, भगवंत नगर, उन्नाव' },
      { en: 'Office: Chairman, Bhagwantnagar Nagar Panchayat (since 2023)', hi: 'दायित्व: अध्यक्ष, नगर पंचायत भगवंतनगर (2023 से)' },
    ],
    faqs: [
      {
        q: { en: 'Where is Ashish Shukla ("Rinku") from?', hi: 'आशीष शुक्ला ("रिंकू") कहाँ के निवासी हैं?' },
        a: {
          en: 'Ashish Shukla is deeply rooted in Bhagwantnagar in Unnao district, Uttar Pradesh, where he grew up, completed school at R. R. B. N. Inter College, and began social service.',
          hi: 'आशीष शुक्ला उत्तर प्रदेश के उन्नाव जिले के भगवंतनगर क्षेत्र के मूल निवासी हैं, जहाँ उन्होंने आर. आर. बी. एन. इंटर कॉलेज से शिक्षा प्राप्त की।',
        },
      },
      {
        q: { en: 'When did he begin his grassroots public outreach?', hi: 'उनका जमीनी जनसंपर्क और समाजसेवा कब शुरू हुई?' },
        a: {
          en: 'He has been active in village outreach, education assistance, and public dialogue across Bhagwantnagar and surrounding panchayats since 2000.',
          hi: 'वर्ष 2000 से ही वे भगवंतनगर व आसपास के गांवों में जनसंपर्क, शिक्षा सहायता और सामुदायिक संवाद के माध्यम से सक्रिय हैं।',
        },
      },
      {
        q: { en: 'What core values define his biography?', hi: 'उनके जीवन परिचय की मुख्य विशेषता क्या है?' },
        a: {
          en: 'Self-earned civic trust rather than inherited politics — focusing on accessible leadership, agricultural roots, and everyday municipal accountability.',
          hi: 'विरासत के बजाय स्वयं के जनसेवा कार्यों से अर्जित विश्वास, कृषि से जुड़ाव और हर नागरिक के लिए सहज उपलब्धता।',
        },
      },
    ],
    relatedLinks: [
      { href: '/journey', label: { en: 'Explore Life Journey', hi: 'जीवन यात्रा देखें' } },
      { href: '/public-life', label: { en: 'Public Service & Vision', hi: 'जनसेवा एवं विज़न' } },
    ],
  },

  journey: {
    path: '/journey',
    label: { en: 'Life Journey', hi: 'जीवन की यात्रा' },
    title: {
      en: 'Life Journey from Bhagwantnagar | Ashish Shukla',
      hi: 'भगवंतनगर से जनसेवा की यात्रा | आशीष शुक्ला',
    },
    description: {
      en: 'Follow the life journey of Ashish Shukla (Rinku) from Bhagwantnagar to Kanpur and back to grassroots leadership in Unnao, Uttar Pradesh.',
      hi: 'भगवंतनगर से कानपुर तक के संघर्ष और पुनः अपने क्षेत्र में लौटकर जनसेवा व नगर विकास का नेतृत्व संभालने की आशीष शुक्ला की जीवन यात्रा।',
    },
    sectionHeading: {
      en: 'Journey Milestones & Frequently Asked Questions',
      hi: 'जीवन यात्रा के प्रमुख पड़ाव व प्रश्नोत्तर',
    },
    summary: {
      en: 'Key stages that shaped Ashish Shukla’s perspective across community dialogue, organizational work, and civic governance.',
      hi: 'आशीष शुक्ला की जीवन यात्रा के वे प्रमुख चरण जिन्होंने उनकी जनसेवा दृष्टि और संगठनात्मक कार्यशैली को आकार दिया।',
    },
    facts: [
      { en: '2000 onward: Grassroots village engagement & youth outreach', hi: '2000 से: ग्रामीण जनसंपर्क और युवा सहभागिता' },
      { en: '2016 onward: Expanded Jan Sunwai & local organizational support', hi: '2016 से: जनसुनवाई और क्षेत्रीय जनसमस्याओं का समाधान' },
      { en: '2023 onward: Civic mandate in Bhagwantnagar Nagar Panchayat', hi: '2023 से: नगर पंचायत भगवंतनगर में नागरिक विकास नेतृत्व' },
    ],
    faqs: [
      {
        q: { en: 'Why did Ashish Shukla return to serve in Bhagwantnagar?', hi: 'आशीष शुक्ला ने भगवंतनगर में ही जनसेवा को क्यों चुना?' },
        a: {
          en: 'Experience in Kanpur and deep ties to home motivated him to stay close to local families and improve roads, sanitation, and civic governance in Bhagwantnagar.',
          hi: 'कानपुर के अनुभवों और माटी से गहरे लगाव ने उन्हें अपने क्षेत्र के लोगों के बीच रहकर सड़क, स्वच्छता व नागरिक सुधार कार्यों के लिए प्रेरित किया।',
        },
      },
      {
        q: { en: 'How is his political & civic journey structured?', hi: 'उनकी सार्वजनिक यात्रा किन सिद्धांतों पर आधारित है?' },
        a: {
          en: 'It follows four simple steps: visit neighborhoods personally, understand local hardships, coordinate with municipal departments, and track resolution.',
          hi: 'यह चार चरणों पर आधारित है — स्वयं क्षेत्र में पहुँचना, समस्या समझना, विभाग से समन्वय करना और कार्य पूरा होने तक निगरानी रखना।',
        },
      },
      {
        q: { en: 'Where can I view field work updates from this journey?', hi: 'इस यात्रा से जुड़े क्षेत्रीय कार्यों की झलक कहाँ देखें?' },
        a: {
          en: 'Visit the Media Gallery and Public Service pages for verified photographs, field inspection videos, and ward updates.',
          hi: 'क्षेत्रीय भ्रमण, निरीक्षण और कार्यक्रमों की तस्वीरें एवं वीडियो आप मीडिया और जनसेवा पेज पर देख सकते हैं।',
        },
      },
    ],
    relatedLinks: [
      { href: '/about', label: { en: 'Read Full Biography', hi: 'पूरा जीवन परिचय पढ़ें' } },
      { href: '/media', label: { en: 'View Photo & Video Media', hi: 'फोटो व वीडियो गैलरी' } },
    ],
  },

  publicLife: {
    path: '/public-life',
    label: { en: 'Public Service & Vision', hi: 'जनसेवा एवं विज़न' },
    title: {
      en: 'Public Service & Bhagwantnagar Vision | Ashish Shukla',
      hi: 'जनसेवा एवं भगवंतनगर का विज़न | आशीष शुक्ला',
    },
    description: {
      en: 'Explore Ashish Shukla (Rinku)’s civic work in Bhagwantnagar Nagar Panchayat — roads, sanitation, drainage, streetlights, and community support.',
      hi: 'नगर पंचायत भगवंतनगर में आशीष शुक्ला की जनसेवा, सड़क निर्माण, नाली सफाई, स्ट्रीट लाइट और नागरिक सहायता पहलों का संपूर्ण विवरण।',
    },
    sectionHeading: {
      en: 'Municipal Governance & Citizen FAQ',
      hi: 'नगर प्रशासन एवं नागरिक प्रश्नोत्तर',
    },
    summary: {
      en: 'Core municipal priorities and field-oriented redressal in Bhagwantnagar Nagar Panchayat, Unnao.',
      hi: 'नगर पंचायत भगवंतनगर, उन्नाव में बुनियादी नागरिक सेवाओं और जनसमस्या निवारण की प्रमुख प्राथमिकताएं।',
    },
    facts: [
      { en: 'Streets & Interlocking Roads across town wards', hi: 'वार्डों में सुरक्षित सड़कें और इंटरलॉकिंग गलियां' },
      { en: 'Regular Sanitation, Waste Collection & Clear Drainage', hi: 'नियमित स्वच्छता अभियान एवं जल निकासी प्रबंधन' },
      { en: 'LED Streetlight Coverage & Community Assistance', hi: 'स्ट्रीट लाइट व्यवस्था एवं जरूरतमंदों को जनसहयोग' },
    ],
    faqs: [
      {
        q: { en: 'What municipal services are prioritized in Bhagwantnagar?', hi: 'भगवंतनगर नगर पंचायत में किन सेवाओं को प्राथमिकता दी जाती है?' },
        a: {
          en: 'Everyday civic essentials: paved streets, clean drains, regular sanitation drives, working streetlights after dark, and accessible drinking water.',
          hi: 'दैनिक नागरिक सुविधाएं जैसे सुगम सड़कें, साफ नालियां, नियमित सफाई, रात्रि प्रकाश व्यवस्था और स्वच्छ पेयजल प्राथमिकता में हैं।',
        },
      },
      {
        q: { en: 'How does the field-oriented grievance redressal process work?', hi: 'जनसमस्या निवारण की फील्ड-आधारित प्रक्रिया क्या है?' },
        a: {
          en: 'Issues reported during ward tours or Jan Sunwai are inspected on site, escalated to the appropriate department, and monitored until completion.',
          hi: 'वार्ड भ्रमण और जनसुनवाई में आई समस्याओं का स्थलीय निरीक्षण कर संबंधित विभाग तक पहुँचाया जाता है और पूर्ण होने तक फॉलो-अप होता है।',
        },
      },
      {
        q: { en: 'How can residents request local civic assistance?', hi: 'स्थानीय नागरिक अपनी समस्या या अनुरोध कैसे भेज सकते हैं?' },
        a: {
          en: 'Residents can submit ward details online via the Contact page or email ashishshuklaoffice@gmail.com for municipal follow-up.',
          hi: 'नागरिक संपर्क पेज पर अपने वार्ड व समस्या का विवरण भेज सकते हैं अथवा ashishshuklaoffice@gmail.com पर ईमेल कर सकते हैं।',
        },
      },
    ],
    relatedLinks: [
      { href: '/development', label: { en: 'Development & Ideas', hi: 'विकास एवं विचार' } },
      { href: '/contact', label: { en: 'Submit Civic Request', hi: 'समस्या / संदेश भेजें' } },
    ],
  },

  politicalJourney: {
    path: '/political-journey',
    label: { en: 'Political Journey', hi: 'राजनीतिक यात्रा' },
    title: {
      en: 'Political & Public Mandate | Ashish Shukla (Rinku)',
      hi: 'राजनीतिक यात्रा एवं जनादेश | आशीष शुक्ला (रिंकू)',
    },
    description: {
      en: 'Learn about Ashish Shukla (Rinku)’s organizational journey with BJP and election as Chairman of Bhagwantnagar Nagar Panchayat in Unnao in 2023.',
      hi: 'भारतीय जनता पार्टी के साथ संगठनात्मक जुड़ाव और वर्ष 2023 में नगर पंचायत भगवंतनगर (उन्नाव) के अध्यक्ष निर्वाचन की राजनीतिक यात्रा।',
    },
    sectionHeading: {
      en: 'Political Mandate & Frequently Asked Questions',
      hi: 'राजनीतिक यात्रा एवं प्रमुख प्रश्न',
    },
    summary: {
      en: 'Overview of organizational discipline, public trust, and municipal stewardship in Bhagwantnagar.',
      hi: 'भगवंतनगर में संगठनात्मक कार्य, जनविश्वास और नगर पंचायत नेतृत्व का संक्षिप्त विवरण।',
    },
    facts: [
      { en: 'Political Affiliation: Bharatiya Janata Party (BJP)', hi: 'राजनीतिक संबद्धता: भारतीय जनता पार्टी (भाजपा)' },
      { en: '2023 Election: Elected Chairman, Bhagwantnagar Nagar Panchayat', hi: '2023 जनादेश: नगर पंचायत भगवंतनगर के अध्यक्ष निर्वाचित' },
      { en: 'District: Unnao, Uttar Pradesh (166-Bhagwant Nagar)', hi: 'जिला: उन्नाव, उत्तर प्रदेश (166-भगवंत नगर)' },
    ],
    faqs: [
      {
        q: { en: 'When was Ashish Shukla elected Chairman of Bhagwantnagar?', hi: 'आशीष शुक्ला नगर पंचायत भगवंतनगर के अध्यक्ष कब निर्वाचित हुए?' },
        a: {
          en: 'He was elected Chairman of the Bhagwantnagar Nagar Panchayat in the 2023 Uttar Pradesh urban local body elections.',
          hi: 'वे वर्ष 2023 के उत्तर प्रदेश नगरीय निकाय चुनावों में नगर पंचायत भगवंतनगर के अध्यक्ष निर्वाचित हुए।',
        },
      },
      {
        q: { en: 'Which political party does Ashish Shukla represent?', hi: 'आशीष शुक्ला किस राजनीतिक दल से जुड़े हैं?' },
        a: {
          en: 'Ashish Shukla is associated with the Bharatiya Janata Party (BJP) and works aligned with good governance and Antyodaya principles.',
          hi: 'आशीष शुक्ला भारतीय जनता पार्टी (भाजपा) से जुड़े हैं और सुशासन व अंत्योदय के सिद्धांतों के अनुरूप कार्य करते हैं।',
        },
      },
      {
        q: { en: 'What is the focus of his municipal term?', hi: 'उनके कार्यकाल का मुख्य केंद्र क्या है?' },
        a: {
          en: 'Transparent local administration, clean wards, road connectivity, drainage, and direct citizen access without intermediaries.',
          hi: 'पारदर्शी नगर प्रशासन, स्वच्छ वार्ड, बेहतर सड़क व जल निकासी और बिना किसी बिचौलिए के नागरिकों तक सीधी पहुँच।',
        },
      },
    ],
    relatedLinks: [
      { href: '/public-life', label: { en: 'Civic Priorities', hi: 'नागरिक प्राथमिकताएं' } },
      { href: '/ideals', label: { en: 'Ideals & Inspiration', hi: 'हमारे आदर्श' } },
    ],
  },

  development: {
    path: '/development',
    label: { en: 'Development & Ideas', hi: 'विकास एवं विचार' },
    title: {
      en: 'Development & Civic Ideas for Bhagwantnagar | Ashish Shukla',
      hi: 'भगवंतनगर विकास एवं जनहित विचार | आशीष शुक्ला',
    },
    description: {
      en: 'Understand Ashish Shukla’s practical development approach, local priorities, government welfare guides, and verified progress figures in UP and India.',
      hi: 'आशीष शुक्ला की विकास दृष्टि, क्षेत्रीय प्राथमिकताएं, जनकल्याणकारी योजनाओं की सरल जानकारी और उत्तर प्रदेश व देश के विकास आँकड़े देखें।',
    },
    sectionHeading: {
      en: 'Development Approach & Citizen FAQ',
      hi: 'विकास दृष्टिकोण एवं प्रमुख प्रश्नोत्तर',
    },
    summary: {
      en: 'How public infrastructure, transparent scheme awareness, and ward priorities work together in Bhagwantnagar.',
      hi: 'भगवंतनगर में बुनियादी ढाँचा, सरकारी योजनाओं की जागरूकता और स्थानीय प्राथमिकताएं किस प्रकार आगे बढ़ रही हैं।',
    },
    facts: [
      { en: '5 Core Local Priorities: Roads, Education, Health, Water & Dialogue', hi: '5 मुख्य प्राथमिकताएं: सड़क, शिक्षा, स्वास्थ्य, पेयजल व संवाद' },
      { en: 'Plain-language guides on central & state welfare schemes', hi: 'केंद्र व राज्य की प्रमुख जनकल्याण योजनाओं की सरल जानकारी' },
      { en: 'Verified infrastructure & connectivity progress benchmarks', hi: 'आधिकारिक आँकड़ों पर आधारित विकास यात्रा का विवरण' },
    ],
    faqs: [
      {
        q: { en: 'What are the five key area priorities in Bhagwantnagar?', hi: 'भगवंतनगर क्षेत्र की पाँच मुख्य विकास प्राथमिकताएं क्या हैं?' },
        a: {
          en: 'Connected village roads, school infrastructure support, accessible healthcare camps, clean drinking water & drainage, and regular public dialogue.',
          hi: 'सुगम सड़क संपर्क, विद्यालय सहयोग, स्वास्थ्य शिविर व चिकित्सा पहुँच, पेयजल-जल निकासी व्यवस्था और नियमित जनसंवाद।',
        },
      },
      {
        q: { en: 'What information is available in Ideas & Articles?', hi: 'विचार एवं लेख सेक्शन में क्या जानकारी उपलब्ध है?' },
        a: {
          en: 'Clear guides covering eligibility, benefits, and official application steps for public health, housing, farmer welfare, and sanitation schemes.',
          hi: 'इसमें स्वास्थ्य, आवास, किसान कल्याण और स्वच्छता से जुड़ी योजनाओं की पात्रता, लाभ व आधिकारिक आवेदन प्रक्रिया सरल भाषा में दी गई है।',
        },
      },
      {
        q: { en: 'Are official government data sources cited?', hi: 'क्या विकास आँकड़ों के लिए आधिकारिक स्रोत दिए गए हैं?' },
        a: {
          en: 'Yes, scheme guides and development statistics include direct links to official Government of India and Uttar Pradesh portals.',
          hi: 'हाँ, प्रत्येक योजना लेख और विकास आँकड़े भारत सरकार व उत्तर प्रदेश सरकार के आधिकारिक पोर्टलों के संदर्भ के साथ दिए गए हैं।',
        },
      },
    ],
    relatedLinks: [
      { href: '/development/ideas', label: { en: 'Read Ideas & Articles', hi: 'सभी विचार एवं लेख पढ़ें' } },
      { href: '/development/journey', label: { en: 'View Development Journey', hi: 'विकास यात्रा देखें' } },
    ],
  },

  ideas: {
    path: '/development/ideas',
    label: { en: 'Ideas & Articles', hi: 'विचार एवं लेख' },
    title: {
      en: 'Welfare Schemes, Ideas & Articles | Ashish Shukla',
      hi: 'जनकल्याण योजनाएं, विचार एवं लेख | आशीष शुक्ला',
    },
    description: {
      en: 'Read clear explainers on government welfare schemes for families, farmers, healthcare, housing, and sanitation with official source links.',
      hi: 'परिवारों, किसानों, स्वास्थ्य, आवास और स्वच्छता से जुड़ी सरकारी योजनाओं के लाभ, पात्रता व आवेदन प्रक्रिया पर सरल लेख पढ़ें।',
    },
    sectionHeading: {
      en: 'Public Scheme Guides & Frequently Asked Questions',
      hi: 'योजना मार्गदर्शन एवं प्रमुख प्रश्न',
    },
    summary: {
      en: 'Practical citizen-friendly explainers with verified official portal references.',
      hi: 'नागरिकों के लिए सरल भाषा में योजनाओं की जानकारी व आधिकारिक लिंक।',
    },
    facts: [
      { en: 'Covers Healthcare, Farmers, Housing, Energy & Sanitation', hi: 'स्वास्थ्य, किसान, आवास, ऊर्जा और स्वच्छता योजनाओं की जानकारी' },
      { en: 'Written in simple English & Hindi for easy family access', hi: 'आसान हिंदी व अंग्रेज़ी में पात्रता और आवेदन चरणों का विवरण' },
      { en: 'Every article cites its verified government portal', hi: 'प्रत्येक लेख में आधिकारिक सरकारी वेबसाइट का संदर्भ शामिल' },
    ],
    faqs: [
      {
        q: { en: 'How do these scheme articles help Bhagwantnagar residents?', hi: 'ये योजना लेख भगवंतनगर के नागरिकों की मदद कैसे करते हैं?' },
        a: {
          en: 'Each article breaks down complex scheme guidelines into plain steps covering benefits, eligibility, required documents, and official portals.',
          hi: 'प्रत्येक लेख में योजना के लाभ, पात्रता, आवश्यक दस्तावेज और आधिकारिक पोर्टल पर आवेदन की सीधी विधि समझाई गई है।',
        },
      },
      {
        q: { en: 'Can I filter articles by topic?', hi: 'क्या विषयों के अनुसार लेख छांटे जा सकते हैं?' },
        a: {
          en: 'Yes, use the category filter buttons above the article grid to browse schemes by health, agriculture, housing, or infrastructure.',
          hi: 'हाँ, ऊपर दिए गए श्रेणी फ़िल्टर बटन से आप स्वास्थ्य, कृषि, आवास या विकास विषय के अनुसार लेख देख सकते हैं।',
        },
      },
      {
        q: { en: 'Where do I apply for these welfare programmes?', hi: 'इन योजनाओं के लिए आवेदन कहाँ करना होता है?' },
        a: {
          en: 'Applications must be submitted on the official government portals linked inside each article or through authorized CSC / Jan Seva Kendras.',
          hi: 'आवेदन केवल लेख में दिए गए आधिकारिक सरकारी पोर्टल अथवा अधिकृत जनसेवा केंद्र (CSC) के माध्यम से ही करें।',
        },
      },
    ],
    relatedLinks: [
      { href: '/development', label: { en: 'Back to Development', hi: 'विकास एवं विचार पर जाएँ' } },
      { href: '/contact', label: { en: 'Ask Public Office', hi: 'सहायता हेतु संपर्क करें' } },
    ],
  },

  devJourney: {
    path: '/development/journey',
    label: { en: 'Development Journey', hi: 'विकास यात्रा' },
    title: {
      en: 'Infrastructure & Development Journey | Ashish Shukla',
      hi: 'बुनियादी ढाँचा एवं विकास यात्रा | आशीष शुक्ला',
    },
    description: {
      en: 'Review official infrastructure growth figures across India and Uttar Pradesh — highways, railways, clean energy, housing, and digital services.',
      hi: 'भारत और उत्तर प्रदेश में बुनियादी ढाँचे, सड़क, रेलवे, आवास, पेयजल और स्वच्छ ऊर्जा के विकास से जुड़े आधिकारिक आँकड़े देखें।',
    },
    sectionHeading: {
      en: 'Development Indicators & Frequently Asked Questions',
      hi: 'विकास संकेतक एवं प्रमुख प्रश्नोत्तर',
    },
    summary: {
      en: 'Official growth benchmarks across national and Uttar Pradesh infrastructure.',
      hi: 'राष्ट्रीय एवं उत्तर प्रदेश स्तर पर बुनियादी ढाँचे की प्रगति के आधिकारिक आँकड़े।',
    },
    facts: [
      { en: 'Tracks National & Uttar Pradesh Infrastructure Milestones', hi: 'भारत और उत्तर प्रदेश दोनों के विकास संकेतकों का संकलन' },
      { en: 'Covers Roads, Expressways, Sanitation, Tap Water & Power', hi: 'सड़क, एक्सप्रेसवे, स्वच्छता, पेयजल और बिजली पर केंद्रित' },
      { en: 'Grounded in verifiable public ministry records', hi: 'आधिकारिक मंत्रालयों और प्रशासनिक रिपोर्टों पर आधारित' },
    ],
    faqs: [
      {
        q: { en: 'What metrics are highlighted in Development Journey?', hi: 'विकास यात्रा पेज पर किन प्रमुख आँकड़ों को दर्शाया गया है?' },
        a: {
          en: 'Verified progress indicators across national highways, expressways in UP, rural sanitation coverage, piped water access, and rural electrification.',
          hi: 'राष्ट्रीय राजमार्ग, उत्तर प्रदेश के एक्सप्रेसवे, ग्रामीण स्वच्छता, हर घर जल और विद्युतीकरण से जुड़े प्रमाणित आँकड़े दर्शाए गए हैं।',
        },
      },
      {
        q: { en: 'How do state-level works connect to Bhagwantnagar?', hi: 'प्रदेश स्तरीय विकास कार्य भगवंतनगर से कैसे जुड़ते हैं?' },
        a: {
          en: 'Improved regional expressways, electricity grids, and civic funds directly strengthen municipal roads, drainage, and local trade in Unnao.',
          hi: 'बेहतर क्षेत्रीय सड़क संपर्क, बिजली और नगरीय विकास योजनाएं सीधे भगवंतनगर और उन्नाव के स्थानीय विकास को गति देती हैं।',
        },
      },
      {
        q: { en: 'Where can I inspect individual scheme guides?', hi: 'व्यक्तिगत सरकारी योजनाओं की विस्तृत जानकारी कहाँ देखें?' },
        a: {
          en: 'Visit the Ideas & Articles section for full scheme summaries, eligibility conditions, and direct application links.',
          hi: 'योजनाओं की पात्रता और आवेदन लिंक देखने के लिए विचार एवं लेख पेज पर जाएँ।',
        },
      },
    ],
    relatedLinks: [
      { href: '/development/ideas', label: { en: 'View Scheme Guides', hi: 'योजनाओं के लेख देखें' } },
      { href: '/public-life', label: { en: 'Local Civic Work', hi: 'स्थानीय जनसेवा कार्य' } },
    ],
  },

  ideals: {
    path: '/ideals',
    label: { en: 'Our Ideals', hi: 'हमारे आदर्श' },
    title: {
      en: 'Our Ideals & Inspiring Leaders | Ashish Shukla (Rinku)',
      hi: 'हमारे आदर्श एवं प्रेरणास्रोत व्यक्तित्व | आशीष शुक्ला',
    },
    description: {
      en: 'Meet the national thinkers, freedom fighters, and public leaders who inspire Ashish Shukla (Rinku)’s values, service ethic, and civic vision.',
      hi: 'उन राष्ट्रनायकों, विचारकों और जननेताओं के बारे में जानें जिनके आदर्श आशीष शुक्ला (रिंकू) की जनसेवा और कार्यशैली को प्रेरित करते हैं।',
    },
    sectionHeading: {
      en: 'Ideals Overview & Frequently Asked Questions',
      hi: 'आदर्श व्यक्तित्व एवं प्रमुख प्रश्न',
    },
    summary: {
      en: 'National leaders, cultural reformers, and statesmen whose principles guide public conduct.',
      hi: 'वे राष्ट्रनायक, समाज सुधारक और जननेता जिनके विचार सार्वजनिक जीवन का मार्गदर्शन करते हैं।',
    },
    facts: [
      { en: 'Includes National Thinkers, RSS Founders & Freedom Heroes', hi: 'राष्ट्रचिंतक, स्वतंत्रता सेनानी एवं मार्गदर्शक नेतृत्व शामिल' },
      { en: 'Filterable across Ideological & National Leadership Categories', hi: 'श्रेणियों के अनुसार सभी महापुरुषों का सुव्यवस्थित परिचय' },
      { en: 'Interactive bio cards with verified birth years & quotes', hi: 'जन्म वर्ष, संक्षिप्त जीवन परिचय और प्रेरणादायक विचारों सहित' },
    ],
    faqs: [
      {
        q: { en: 'Who are featured on the Our Ideals page?', hi: 'हमारे आदर्श पेज पर किन व्यक्तित्वों को शामिल किया गया है?' },
        a: {
          en: 'National leaders, social reformers, freedom fighters, and contemporary governance figures whose thoughts shape service-oriented public life.',
          hi: 'इसमें स्वतंत्रता सेनानी, राष्ट्रचिंतक, समाज सुधारक और सुशासन के प्रेरणास्रोत समकालीन नेतृत्व शामिल हैं।',
        },
      },
      {
        q: { en: 'Can I read detailed biographies of each ideal?', hi: 'क्या प्रत्येक व्यक्तित्व का विस्तृत विवरण पढ़ा जा सकता है?' },
        a: {
          en: 'Yes, clicking any card opens a detailed view with key life context, values, and inspiring messages.',
          hi: 'हाँ, किसी भी कार्ड पर क्लिक करके आप उनका संक्षिप्त जीवन परिचय और प्रेरणादायक विचार पढ़ सकते हैं।',
        },
      },
      {
        q: { en: 'Can I create greeting cards featuring national anniversaries?', hi: 'क्या महापुरुषों की जयंती/पुण्यतिथि पर ई-कार्ड बनाए जा सकते हैं?' },
        a: {
          en: 'Yes, visit the e-Card maker page to generate personalized festival and anniversary tribute cards.',
          hi: 'हाँ, ई-कार्ड पेज पर जाकर आप महापुरुषों की जयंती, पुण्यतिथि एवं त्योहारों के शुभकामना कार्ड बना सकते हैं।',
        },
      },
    ],
    relatedLinks: [
      { href: '/e-card', label: { en: 'Create Tribute e-Card', hi: 'ई-कार्ड बनाएँ' } },
      { href: '/about', label: { en: 'About Ashish Shukla', hi: 'आशीष शुक्ला परिचय' } },
    ],
  },

  media: {
    path: '/media',
    label: { en: 'Media Gallery', hi: 'मीडिया गैलरी' },
    title: {
      en: 'Photos, Field Visits & Video Gallery | Ashish Shukla',
      hi: 'तस्वीरें, जनसंपर्क एवं वीडियो गैलरी | आशीष शुक्ला',
    },
    description: {
      en: 'Browse verified photographs and field videos of Ashish Shukla (Rinku) — ward inspections, community outreach, and public events in Bhagwantnagar.',
      hi: 'भगवंतनगर में आशीष शुक्ला (रिंकू) के क्षेत्रीय निरीक्षण, जनसंपर्क, सामुदायिक कार्यक्रमों की तस्वीरें और वीडियो गैलरी देखें।',
    },
    sectionHeading: {
      en: 'Media Archive & Frequently Asked Questions',
      hi: 'मीडिया अभिलेखागार एवं प्रमुख प्रश्न',
    },
    summary: {
      en: 'Curated visual documentation of civic inspections, public gatherings, and regional events in Bhagwantnagar.',
      hi: 'भगवंतनगर में जनसंपर्क, विकास निरीक्षण और सार्वजनिक कार्यक्रमों का दृश्य संकलन।',
    },
    facts: [
      { en: 'High-resolution field photography with lightbox viewer', hi: 'क्षेत्रीय जनसंपर्क व कार्यक्रमों की उच्च-गुणवत्ता वाली तस्वीरें' },
      { en: 'Curated field inspection & public event videos', hi: 'समीक्षा, खेल प्रतियोगिता व जनसंवाद के वीडियो' },
      { en: 'Regularly complemented by Facebook & Instagram updates', hi: 'फेसबुक और इंस्टाग्राम अपडेट्स से जुड़ा ताज़ा संकलन' },
    ],
    faqs: [
      {
        q: { en: 'What does the Media Gallery showcase?', hi: 'मीडिया गैलरी में किस प्रकार की सामग्री उपलब्ध है?' },
        a: {
          en: 'Verified photographs and field videos from sanitation drives, sports events, road inspections, and community dialogues in Bhagwantnagar, Unnao.',
          hi: 'इसमें उन्नाव के भगवंतनगर में स्वच्छता अभियान, खेल प्रतियोगिता, सड़क निरीक्षण और जनसंवाद कार्यक्रमों की तस्वीरें व वीडियो हैं।',
        },
      },
      {
        q: { en: 'How can I open a photo or video in full screen?', hi: 'तस्वीरों या वीडियो को बड़ी स्क्रीन में कैसे देखें?' },
        a: {
          en: 'Tap any photograph or video card to launch the built-in full-screen viewer with previous/next navigation.',
          hi: 'किसी भी तस्वीर या वीडियो पर क्लिक करते ही फुल-स्क्रीन व्यूअर खुल जाता है जहाँ आप अगली/पिछली सामग्री देख सकते हैं।',
        },
      },
      {
        q: { en: 'Where can media or press enquiries be sent?', hi: 'प्रेस या मीडिया संबंधी संपर्क कहाँ किया जा सकता है?' },
        a: {
          en: 'Press requests and event invitations can be sent to ashishshuklaoffice@gmail.com or via the Contact page.',
          hi: 'मीडिया संवाद व कार्यक्रम निमंत्रण ashishshuklaoffice@gmail.com पर अथवा संपर्क पेज के माध्यम से भेज सकते हैं।',
        },
      },
    ],
    relatedLinks: [
      { href: '/public-life', label: { en: 'Explore Civic Work', hi: 'जनसेवा कार्य देखें' } },
      { href: '/contact', label: { en: 'Press & Media Contact', hi: 'मीडिया संपर्क' } },
    ],
  },

  contact: {
    path: '/contact',
    label: { en: 'Connect & Contact', hi: 'संपर्क' },
    title: {
      en: 'Connect & Official Contact Desk | Ashish Shukla (Rinku)',
      hi: 'संपर्क एवं जनसंवाद कार्यालय | आशीष शुक्ला (रिंकू)',
    },
    description: {
      en: 'Connect directly with Ashish Shukla (Rinku)’s public office in Bhagwantnagar, Unnao for civic issues, community requests, or event invitations.',
      hi: 'नगर पंचायत भगवंतनगर, उन्नाव में जनसमस्याओं, क्षेत्रीय सुझावों व कार्यक्रम निमंत्रण के लिए आशीष शुक्ला (रिंकू) के कार्यालय से सीधा संपर्क करें।',
    },
    sectionHeading: {
      en: 'Contact Process & Frequently Asked Questions',
      hi: 'संपर्क प्रक्रिया एवं प्रमुख प्रश्नोत्तर',
    },
    summary: {
      en: 'Official channels for citizen grievances, ward feedback, and event invitations in Bhagwantnagar.',
      hi: 'भगवंतनगर में नागरिक समस्याओं, सुझावों और आधिकारिक संवाद हेतु संपर्क माध्यमों की जानकारी।',
    },
    facts: [
      { en: 'Official Email: ashishshuklaoffice@gmail.com', hi: 'आधिकारिक ईमेल: ashishshuklaoffice@gmail.com' },
      { en: 'Coverage: All wards & surrounding areas of Bhagwantnagar, Unnao', hi: 'कार्यक्षेत्र: नगर पंचायत भगवंतनगर एवं उन्नाव क्षेत्र' },
      { en: 'Verified Social Channels: Facebook, Instagram & X (@Ashish4Shuka)', hi: 'आधिकारिक सोशल मीडिया: फेसबुक, इंस्टाग्राम व एक्स (@Ashish4Shuka)' },
    ],
    faqs: [
      {
        q: { en: 'How can citizens submit a civic issue or petition?', hi: 'नागरिक अपनी जनसमस्या या सुझाव कैसे दर्ज करा सकते हैं?' },
        a: {
          en: 'Fill out the online message form above with your name, contact number, ward or village, and issue details, or email ashishshuklaoffice@gmail.com.',
          hi: 'ऊपर दिए गए फॉर्म में अपना नाम, फ़ोन नंबर, वार्ड/गाँव और समस्या का विवरण भरकर भेजें या सीधे ashishshuklaoffice@gmail.com पर ईमेल करें।',
        },
      },
      {
        q: { en: 'What details help resolve ward requests faster?', hi: 'किस जानकारी से समस्या का समाधान तेज़ी से होता है?' },
        a: {
          en: 'Including the exact ward number or village landmark, nature of issue (sanitation, drainage, road, streetlight), and phone number helps quick follow-up.',
          hi: 'सही वार्ड या गाँव का नाम, समस्या का प्रकार (सफाई, नाली, सड़क, स्ट्रीट लाइट) और फ़ोन नंबर लिखने से त्वरित कार्यवाही में मदद मिलती है।',
        },
      },
      {
        q: { en: 'Are there official social accounts to follow updates?', hi: 'नियमित जनसंवाद अपडेट किस सोशल मीडिया पर मिलते हैं?' },
        a: {
          en: 'Updates are shared regularly on Facebook (@ashish4unnaao), Instagram (@ashish4unnao), and X (@Ashish4Shuka).',
          hi: 'ताज़ा जानकारी फेसबुक (@ashish4unnaao), इंस्टाग्राम (@ashish4unnao) और एक्स (@Ashish4Shuka) पर साझा की जाती है।',
        },
      },
    ],
    relatedLinks: [
      { href: '/public-life', label: { en: 'Municipal Services', hi: 'नगर पंचायत सेवाएं' } },
      { href: '/e-card', label: { en: 'Create Greeting e-Card', hi: 'शुभकामना ई-कार्ड बनाएँ' } },
    ],
  },

  ecard: {
    path: '/e-card',
    label: { en: 'Greeting e-Card', hi: 'ई-कार्ड' },
    title: {
      en: 'Personalized Greeting e-Card Maker | Ashish Shukla',
      hi: 'शुभकामना एवं श्रद्धांजलि ई-कार्ड | आशीष शुक्ला',
    },
    description: {
      en: 'Create and download personalized festival, birthday, and national tribute e-Cards with your name and photo, or share directly on WhatsApp.',
      hi: 'त्योहारों, राष्ट्रीय पर्वों व महापुरुषों की जयंती पर अपने नाम और फ़ोटो के साथ सुंदर ई-कार्ड बनाएँ, डाउनलोड करें और सीधे WhatsApp पर भेजें।',
    },
    sectionHeading: {
      en: 'e-Card Maker Guide & Frequently Asked Questions',
      hi: 'ई-कार्ड उपयोग विधि एवं प्रमुख प्रश्न',
    },
    summary: {
      en: 'Privacy-friendly browser-based e-Card generator for festivals, wishes, and national tributes.',
      hi: 'त्योहारों, शुभकामनाओं और जयंती/पुण्यतिथि पर व्यक्तिगत ई-कार्ड बनाने की सरल सुविधा।',
    },
    facts: [
      { en: '16+ Festivals & National Days + Ideals Anniversary Tributes', hi: '16+ त्योहार एवं राष्ट्रीय पर्व व महापुरुष जयंती कार्ड उपलब्ध' },
      { en: 'Privacy-safe: Uploaded photos stay inside your device browser', hi: 'पूर्णतः सुरक्षित: आपकी फ़ोटो सर्वर पर अपलोड नहीं होती' },
      { en: 'Instant PNG download & direct WhatsApp sharing', hi: 'तुरंत इमेज डाउनलोड और WhatsApp पर साझा करने की सुविधा' },
    ],
    faqs: [
      {
        q: { en: 'Is my photo uploaded to any server when making an e-Card?', hi: 'क्या ई-कार्ड बनाते समय मेरी फ़ोटो सर्वर पर अपलोड होती है?' },
        a: {
          en: 'No. Your selected photo is processed locally inside your browser to generate the card and is never uploaded or stored on any server.',
          hi: 'नहीं। आपकी फ़ोटो केवल आपके फ़ोन या कंप्यूटर के ब्राउज़र में ही कार्ड पर जुड़ती है और कहीं भी अपलोड नहीं होती।',
        },
      },
      {
        q: { en: 'What occasions are supported in the e-Card tool?', hi: 'इस ई-कार्ड टूल में कौन-कौन से अवसर उपलब्ध हैं?' },
        a: {
          en: 'Major festivals like Deepawali, Holi, Navratri, Chhath Puja, Eid, Christmas, Independence Day, Republic Day, birthdays, and ideals anniversaries.',
          hi: 'दीपावली, होली, छठ पूजा, नवरात्रि, महाशिवरात्रि, ईद, क्रिसमस, स्वतंत्रता दिवस, गणतंत्र दिवस, जन्मदिन व महापुरुष जयंती शामिल हैं।',
        },
      },
      {
        q: { en: 'Can I download and share the e-Card in Hindi or English?', hi: 'क्या ई-कार्ड हिंदी और अंग्रेज़ी दोनों भाषाओं में बन सकता है?' },
        a: {
          en: 'Yes, switch between EN and हिन्दी in the header to generate cards cleanly in either language.',
          hi: 'हाँ, ऊपर भाषा विकल्प से EN या हिन्दी चुनकर आप दोनों भाषाओं में कार्ड डाउनलोड और शेयर कर सकते हैं।',
        },
      },
    ],
    relatedLinks: [
      { href: '/ideals', label: { en: 'View Our Ideals', hi: 'हमारे आदर्श देखें' } },
      { href: '/contact', label: { en: 'Connect With Office', hi: 'कार्यालय से संपर्क करें' } },
    ],
  },
};

export function getPageSeoMetadata(locale: string, key: SeoPageKey) {
  const lang: Locale = locale === 'hi' ? 'hi' : 'en';
  const entry = pageSeoData[key];
  return {
    lang,
    entry,
    title: entry.title[lang],
    description: entry.description[lang],
  };
}

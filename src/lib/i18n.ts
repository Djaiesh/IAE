export type LanguageCode = "en" | "ta" | "te" | "hi" | "kn";

export interface LanguageOption {
  code: LanguageCode;
  label: string;
  nativeName: string;
  shortCode: string;
}

export const SUPPORTED_LANGUAGES: LanguageOption[] = [
  { code: "en", label: "English", nativeName: "English", shortCode: "EN" },
  { code: "ta", label: "Tamil", nativeName: "தமிழ்", shortCode: "தமிழ்" },
  { code: "te", label: "Telugu", nativeName: "తెలుగు", shortCode: "తెలుగు" },
  { code: "hi", label: "Hindi", nativeName: "हिन्दी", shortCode: "हिन्दी" },
  { code: "kn", label: "Kannada", nativeName: "ಕನ್ನಡ", shortCode: "ಕನ್ನಡ" },
];

export const TRANSLATIONS: Record<LanguageCode, Record<string, string>> = {
  en: {
    // Navigation
    "nav.home": "Home",
    "nav.products": "Products",
    "nav.quality": "Quality",
    "nav.exportProcess": "Export Process",
    "nav.about": "About",
    "nav.contact": "Contact",
    "nav.navigation": "Navigation",

    // Brand
    "brand.tagline": "Import and Export",
    "brand.subtagline": "Direct Origin Agricultural Commodities, Sea Freight & Certified Provenance",

    // Actions & Buttons
    "action.contact": "Contact",
    "action.contactWhatsapp": "Contact on WhatsApp",
    "action.talkWithUs": "Talk With Us",
    "action.ourServices": "Our Services",
    "action.requestSpotQuote": "Request Spot Quote",
    "action.exploreCommodities": "Explore Commodities",
    "action.chatWithUs": "Chat With Us",
    "action.fullCatalogue": "Full Catalogue →",
    "action.viewOnMaps": "View on Maps",
    "action.join": "Join",
    "action.skip": "Skip",
    "action.downloadPortfolio": "Download Portfolio (PDF)",
    "action.inspectQualityDossier": "Inspect Quality Dossier",

    // Sections
    "section.commodities": "Commodities",
    "section.headquarters": "Headquarters & Location",
    "section.monthlyDigest": "Monthly Spot CIF & Market Intelligence Digest",
    "section.newsletterPlaceholder": "Enter corporate email...",
    "section.allRightsReserved": "ALL RIGHTS RESERVED.",
    "section.builtBy": "Built by freelanceXpress — Empowering Global Commerce with High-Performance Digital Solutions",
    "section.selectLanguage": "Select Language",
  },
  ta: {
    // Navigation
    "nav.home": "முகப்பு",
    "nav.products": "பொருட்கள்",
    "nav.quality": "தரம்",
    "nav.exportProcess": "ஏற்றுமதி செயல்முறை",
    "nav.about": "எங்களை பற்றி",
    "nav.contact": "தொடர்பு",
    "nav.navigation": "வழிசெலுத்தல்",

    // Brand
    "brand.tagline": "இறக்குமதி மற்றும் ஏற்றுமதி",
    "brand.subtagline": "நேரடி வேளாண் பொருட்கள், கடல்வழி சரக்கு மற்றும் சான்றளிக்கப்பட்ட நம்பகத்தன்மை",

    // Actions & Buttons
    "action.contact": "தொடர்பு",
    "action.contactWhatsapp": "வாட்ஸ்அப்பில் தொடர்பு கொள்ள",
    "action.talkWithUs": "எங்களுடன் பேசவும்",
    "action.ourServices": "எங்கள் சேவைகள்",
    "action.requestSpotQuote": "ஸ்பாட் விலை விவரம் கேட்க",
    "action.exploreCommodities": "பொருட்களை ஆராய்க",
    "action.chatWithUs": "நேரடி உரையாடல்",
    "action.fullCatalogue": "முழு பட்டியல் →",
    "action.viewOnMaps": "வரைபடத்தில் பார்க்க",
    "action.join": "இணையுங்கள்",
    "action.skip": "தவிர்",
    "action.downloadPortfolio": "விவரப் புத்தகம் (PDF)",
    "action.inspectQualityDossier": "தர ஆவணங்களை ஆய்வு செய்க",

    // Sections
    "section.commodities": "ஏற்றுமதி பொருட்கள்",
    "section.headquarters": "தலைமையகம் மற்றும் இருப்பிடம்",
    "section.monthlyDigest": "மாதாந்திர ஸ்பாட் CIF மற்றும் சந்தை தகவல் செய்திமடல்",
    "section.newsletterPlaceholder": "நிறுவன மின்னஞ்சலை உள்ளிடவும்...",
    "section.allRightsReserved": "அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை.",
    "section.builtBy": "freelanceXpress ஆல் உருவாக்கப்பட்டது — உலகளாவிய வணிகத்திற்கான உயர் செயல்திறன் தளம்",
    "section.selectLanguage": "மொழியைத் தேர்ந்தெடுக்கவும்",
  },
  te: {
    // Navigation
    "nav.home": "హోమ్",
    "nav.products": "ఉత్పత్తులు",
    "nav.quality": "నాణ్యత",
    "nav.exportProcess": "ఎగుమతి ప్రక్రియ",
    "nav.about": "మా గురించి",
    "nav.contact": "సంప్రదించండి",
    "nav.navigation": "నావిగేషన్",

    // Brand
    "brand.tagline": "దిగుమతి మరియు ఎగుమతి",
    "brand.subtagline": "ప్రత్యక్ష వ్యవసాయ ఉత్పత్తులు, సముద్ర సరుకు రవాణా & ప్రామాణికత",

    // Actions & Buttons
    "action.contact": "సంప్రదించండి",
    "action.contactWhatsapp": "వాట్సాప్‌లో సంప్రదించండి",
    "action.talkWithUs": "మాతో మాట్లాడండి",
    "action.ourServices": "మా సేవలు",
    "action.requestSpotQuote": "స్పాట్ కొటేషన్ అడగండి",
    "action.exploreCommodities": "సరుకులను అన్వేషించండి",
    "action.chatWithUs": "మాతో చాట్ చేయండి",
    "action.fullCatalogue": "పూర్తి కేటలాగ్ →",
    "action.viewOnMaps": "మ్యాప్‌లో చూడండి",
    "action.join": "చేరండి",
    "action.skip": "దాటవేయి",
    "action.downloadPortfolio": "పోర్ట్‌ఫోలియో డౌన్‌లోడ్ (PDF)",
    "action.inspectQualityDossier": "నాణ్యత పత్రాన్ని పరిశీలించండి",

    // Sections
    "section.commodities": "సరుకులు",
    "section.headquarters": "ప్రధాన కార్యాలయం & స్థానం",
    "section.monthlyDigest": "నెలవారీ స్పాట్ CIF & మార్కెట్ సమాచారం",
    "section.newsletterPlaceholder": "కార్పొరేట్ ఇమెయిల్ నమోదు చేయండి...",
    "section.allRightsReserved": "అన్ని హక్కులూ ప్రత్యేకించబడ్డాయి.",
    "section.builtBy": "freelanceXpress ద్వారా నిర్మించబడింది — గ్లోబల్ కామర్స్ కోసం అధిక పనితీరు డిజిటల్ అనుభవాలు",
    "section.selectLanguage": "భాషను ఎంచుకోండి",
  },
  hi: {
    // Navigation
    "nav.home": "होम",
    "nav.products": "उत्पाद",
    "nav.quality": "गुणवत्ता",
    "nav.exportProcess": "निर्यात प्रक्रिया",
    "nav.about": "हमारे बारे में",
    "nav.contact": "संपर्क",
    "nav.navigation": "नेविगेशन",

    // Brand
    "brand.tagline": "आयात और निर्यात",
    "brand.subtagline": "प्रत्यक्ष मूल कृषि वस्तुएं, समुद्री माल ढुलाई और प्रमाणित गुणवत्ता",

    // Actions & Buttons
    "action.contact": "संपर्क करें",
    "action.contactWhatsapp": "व्हाट्सएप पर संपर्क करें",
    "action.talkWithUs": "हमसे बात करें",
    "action.ourServices": "हमारी सेवाएं",
    "action.requestSpotQuote": "स्पॉट कोटेशन मांगें",
    "action.exploreCommodities": "कमोडिटीज देखें",
    "action.chatWithUs": "हमसे चैट करें",
    "action.fullCatalogue": "पूरी सूची →",
    "action.viewOnMaps": "मैप पर देखें",
    "action.join": "जुड़ें",
    "action.skip": "छोड़ें",
    "action.downloadPortfolio": "पोर्टफोलियो डाउनलोड (PDF)",
    "action.inspectQualityDossier": "गुणवत्ता दस्तावेज देखें",

    // Sections
    "section.commodities": "कमोडिटीज",
    "section.headquarters": "मुख्यालय और स्थान",
    "section.monthlyDigest": "मासिक स्पॉट CIF एवं बाजार विश्लेषण",
    "section.newsletterPlaceholder": "कॉर्पोरेट ईमेल दर्ज करें...",
    "section.allRightsReserved": "सर्वाधिकार सुरक्षित।",
    "section.builtBy": "freelanceXpress द्वारा निर्मित — वैश्विक वाणिज्य हेतु उच्च प्रदर्शन डिजिटल समाधान",
    "section.selectLanguage": "भाषा चुनें",
  },
  kn: {
    // Navigation
    "nav.home": "ಮುಖಪುಟ",
    "nav.products": "ಉತ್ಪನ್ನಗಳು",
    "nav.quality": "ಗುಣಮಟ್ಟ",
    "nav.exportProcess": "ರಫ್ತು ಪ್ರಕ್ರಿಯೆ",
    "nav.about": "ನಮ್ಮ ಬಗ್ಗೆ",
    "nav.contact": "ಸಂಪರ್ಕಿಸಿ",
    "nav.navigation": "ನ್ಯಾವಿಗೇಷನ್",

    // Brand
    "brand.tagline": "ಆಮದು ಮತ್ತು ರಫ್ತು",
    "brand.subtagline": "ನೇರ ಕೃಷಿ ಉತ್ಪನ್ನಗಳು, ಸಮುದ್ರ ಸರಕು ಸಾಗಣೆ ಮತ್ತು ಪ್ರಮಾಣೀಕೃತ ಗುಣಮಟ್ಟ",

    // Actions & Buttons
    "action.contact": "ಸಂಪರ್ಕಿಸಿ",
    "action.contactWhatsapp": "ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಸಂಪರ್ಕಿಸಿ",
    "action.talkWithUs": "ನಮ್ಮೊಂದಿಗೆ ಮಾತನಾಡಿ",
    "action.ourServices": "ನಮ್ಮ ಸೇವೆಗಳು",
    "action.requestSpotQuote": "ಸ್ಪಾಟ್ ಉಲ್ಲೇಖ ಕೇಳಿ",
    "action.exploreCommodities": "ಸರಕುಗಳನ್ನು ಅನ್ವೇಷಿಸಿ",
    "action.chatWithUs": "ನಮ್ಮೊಂದಿಗೆ ಚಾಟ್ ಮಾಡಿ",
    "action.fullCatalogue": "ಪೂರ್ಣ ಪಟ್ಟಿ →",
    "action.viewOnMaps": "ನಕ್ಷೆಯಲ್ಲಿ ನೋಡಿ",
    "action.join": "ಸೇರಿ",
    "action.skip": "ಬಿಟ್ಟುಬಿಡಿ",
    "action.downloadPortfolio": "ಪೋರ್ಟ್ಫೋಲಿಯೋ ಡೌನ್‌ಲೋಡ್ (PDF)",
    "action.inspectQualityDossier": "ಗುಣಮಟ್ಟದ ದಾಖಲೆಯನ್ನು ವೀಕ್ಷಿಸಿ",

    // Sections
    "section.commodities": "ಸರಕುಗಳು",
    "section.headquarters": "ಪ್ರಧಾನ ಕಛೇರಿ & ಸ್ಥಳ",
    "section.monthlyDigest": "ಮಾಸಿಕ ಸ್ಪಾಟ್ CIF & ಮಾರುಕಟ್ಟೆ ಮಾಹಿತಿ ಡೈಜೆಸ್ಟ್",
    "section.newsletterPlaceholder": "ಕಾರ್ಪೊರೇಟ್ ಇಮೇಲ್ ನಮೂದಿಸಿ...",
    "section.allRightsReserved": "ಎಲ್ಲಾ ಹಕ್ಕುಗಳನ್ನು ಕಾಯ್ದಿರಿಸಲಾಗಿದೆ.",
    "section.builtBy": "freelanceXpress ನಿಂದ ನಿರ್ಮಿತ — ಜಾಗತಿಕ ವಾಣಿಜ್ಯಕ್ಕಾಗಿ ಉನ್ನತ ಕಾರ್ಯಕ್ಷಮತೆಯ ವೇದಿಕೆ",
    "section.selectLanguage": "ಭಾಷೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ",
  },
};

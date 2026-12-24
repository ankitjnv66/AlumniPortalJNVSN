import i18n from "i18next";
import { initReactI18next } from "react-i18next";

const resources = {
  en: { translation: {
    navHome: "Home", navAbout: "About School", navAlumni: "Alumni", navEvents: "Events", navStories: "Stories",
    login: "Login", join: "Join Alumni Network", eyebrow: "JAWAHAR NAVODAYA VIDYALAYA · SIDDHARTHNAGAR",
    heroTitle: "One School. Generations Connected.", heroText: "A shared digital space connecting students, alumni and staff of Jawahar Navodaya Vidyalaya, Siddharthnagar.",
    explore: "Explore the campus", community: "Our community", students: "Students", studentsText: "Learn and grow",
    alumni: "Alumni", alumniText: "Connect and contribute", staff: "Staff", staffText: "Guide and support",
    legacy: "A legacy of learning", legacyText: "Celebrate the institution, its values and the people who shaped it.",
    journeys: "Success across generations", journeysText: "Discover journeys, achievements and experiences of Navodayans.",
    memories: "Events and memories", memoriesText: "Stay connected with school activities and community events.",
    loginTitle: "Welcome back", loginText: "Sign in to your Digital Campus account", email: "Email or mobile number", password: "Password",
    remember: "Remember me", forgot: "Forgot password?", signIn: "Sign in", demo: "Demo only: authentication is not connected yet.",
    dashboard: "Dashboard", directory: "Alumni Directory", batch: "Batch Community", mentorship: "Mentorship",
    contributions: "Contributions", profile: "My Profile", verified: "Verified Alumni", greeting: "Good morning",
    dashboardText: "Here's what's happening in your alumni community.", totalAlumni: "Alumni", upcoming: "Upcoming events",
    mentorPosts: "Mentorship posts", complete: "Complete your profile", completeText: "Add your professional details to connect with other Navodayans.",
    announcements: "Latest announcements", announcementsText: "Important community updates and notices.",
    nextEvent: "Upcoming event", eventTitle: "Alumni Community Gathering", eventPlace: "JNV Siddharthnagar",
    about: "About the school", aboutText: "A place to learn, grow and build lifelong connections.",
    footer: "One School. Generations Connected. A Lifetime of Belonging."
  }},
  hi: { translation: {
    navHome: "होम", navAbout: "विद्यालय परिचय", navAlumni: "पूर्व छात्र", navEvents: "कार्यक्रम", navStories: "कहानियाँ",
    login: "लॉगिन", join: "पूर्व छात्र नेटवर्क से जुड़ें", eyebrow: "जवाहर नवोदय विद्यालय · सिद्धार्थनगर",
    heroTitle: "एक विद्यालय। पीढ़ियों का जुड़ाव।", heroText: "जवाहर नवोदय विद्यालय, सिद्धार्थनगर के विद्यार्थियों, पूर्व छात्रों और कर्मचारियों को जोड़ने वाला एक साझा डिजिटल मंच।",
    explore: "कैंपस देखें", community: "हमारा समुदाय", students: "विद्यार्थी", studentsText: "सीखें और आगे बढ़ें",
    alumni: "पूर्व छात्र", alumniText: "जुड़ें और योगदान दें", staff: "विद्यालय स्टाफ", staffText: "मार्गदर्शन और सहयोग",
    legacy: "शिक्षा की विरासत", legacyText: "संस्थान, उसके मूल्यों और इसे गढ़ने वाले लोगों का उत्सव।",
    journeys: "पीढ़ियों की सफलता", journeysText: "नवोदय के पूर्व छात्रों की यात्राएँ, उपलब्धियाँ और अनुभव जानें।",
    memories: "कार्यक्रम और यादें", memoriesText: "विद्यालय की गतिविधियों और सामुदायिक कार्यक्रमों से जुड़े रहें।",
    loginTitle: "आपका स्वागत है", loginText: "अपने डिजिटल कैंपस खाते में लॉगिन करें", email: "ईमेल या मोबाइल नंबर", password: "पासवर्ड",
    remember: "मुझे याद रखें", forgot: "पासवर्ड भूल गए?", signIn: "लॉगिन करें", demo: "यह डेमो है: लॉगिन सुविधा अभी कनेक्ट नहीं है।",
    dashboard: "डैशबोर्ड", directory: "पूर्व छात्र निर्देशिका", batch: "बैच समुदाय", mentorship: "मार्गदर्शन",
    contributions: "योगदान", profile: "मेरी प्रोफ़ाइल", verified: "सत्यापित पूर्व छात्र", greeting: "सुप्रभात",
    dashboardText: "आपके पूर्व छात्र समुदाय की ताज़ा जानकारी।", totalAlumni: "पूर्व छात्र", upcoming: "आगामी कार्यक्रम",
    mentorPosts: "मार्गदर्शन पोस्ट", complete: "अपनी प्रोफ़ाइल पूरी करें", completeText: "अन्य नवोदयनों से जुड़ने के लिए अपना व्यावसायिक विवरण जोड़ें।",
    announcements: "नवीनतम घोषणाएँ", announcementsText: "समुदाय की महत्वपूर्ण जानकारी और सूचनाएँ।",
    nextEvent: "आगामी कार्यक्रम", eventTitle: "पूर्व छात्र मिलन", eventPlace: "जेएनवी सिद्धार्थनगर",
    about: "विद्यालय के बारे में", aboutText: "सीखने, आगे बढ़ने और आजीवन संबंध बनाने का स्थान।",
    footer: "एक विद्यालय। पीढ़ियों का जुड़ाव। अपनत्व का आजीवन रिश्ता।"
  }}
};
const saved = localStorage.getItem("jnv-language") || "en";
i18n.use(initReactI18next).init({ resources, lng: saved, fallbackLng: "en", interpolation: { escapeValue: false } });
export default i18n;
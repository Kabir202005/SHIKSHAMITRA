import React, { createContext, useContext, useState, ReactNode } from 'react';

export type Language = 'en' | 'hi' | 'pa';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const translations: Record<Language, Record<string, string>> = {
  en: {
    // App Navigation
    'nav.dashboard': 'Dashboard',
    'nav.videoLearning': 'Video Learning',
    'nav.myProfile': 'My Profile',
    'nav.courses': 'Courses',
    'nav.assignments': 'Assignments',
    'nav.progress': 'Progress',
    'nav.settings': 'Settings',

    // App Header
    'app.title': 'SHIKSHA MITRA',
    'app.subtitle': 'Digital Learning Platform',
    'app.languageSelector': 'Language',

    // Common
    'common.save': 'Save Changes',
    'common.cancel': 'Cancel',
    'common.search': 'Search',
    'common.filter': 'Filter',
    'common.all': 'All',
    'common.loading': 'Loading...',
    'common.error': 'Error',
    'common.success': 'Success',
    'common.close': 'Close',
    'common.open': 'Open',
    'common.edit': 'Edit',
    'common.delete': 'Delete',
    'common.view': 'View',
    'common.download': 'Download',
    'common.watch': 'Watch',

    // Settings
    'settings.title': 'Settings',
    'settings.subtitle': 'Customize your learning experience',
    'settings.profile': 'Profile',
    'settings.notifications': 'Notifications',
    'settings.appearance': 'Appearance',
    'settings.offline': 'Offline',
    'settings.privacy': 'Privacy',

    // Dashboard
    'dashboard.welcome': 'Ready to continue your learning journey?',
    'dashboard.coursesEnrolled': 'Courses Enrolled',
    'dashboard.videosWatched': 'Videos Watched',
    'dashboard.assignmentsDone': 'Assignments Done',
    'dashboard.averageScore': 'Average Score',
    'dashboard.currentProgress': 'Current Progress',
    'dashboard.continueWatching': 'Continue Watching',
    'dashboard.continueWatchingDesc': 'Pick up where you left off',
    'dashboard.upcomingAssignments': 'Upcoming Assignments',
    'dashboard.upcomingAssignmentsDesc': "Don't miss these deadlines",

    // Defaults
    'default.studentName': 'Priya Sharma',
    'default.email': 'priya.sharma@student.edu',
    'default.phone': '+91 98765 43210',
    'default.school': 'Government High School, Nabha',
    'timezone.ist': 'IST (Indian Standard Time)',
  },

  hi: {
    // App Navigation
    'nav.dashboard': 'डैशबोर्ड',
    'nav.videoLearning': 'वीडियो शिक्षा',
    'nav.myProfile': 'मेरी प्रोफ़ाइल',
    'nav.courses': 'पाठ्यक्रम',
    'nav.assignments': 'असाइनमेंट',
    'nav.progress': 'प्रगति',
    'nav.settings': 'सेटिंग्स',

    // App Header
    'app.title': 'शिक्षा मित्र',
    'app.subtitle': 'डिजिटल लर्निंग प्लेटफ़ॉर्म',
    'app.languageSelector': 'भाषा',

    // Common
    'common.save': 'परिवर्तन सहेजें',
    'common.cancel': 'रद्द करें',
    'common.search': 'खोजें',
    'common.filter': 'फ़िल्टर',
    'common.all': 'सभी',
    'common.loading': 'लोड हो रहा है...',
    'common.error': 'त्रुटि',
    'common.success': 'सफल',
    'common.close': 'बंद करें',
    'common.open': 'खोलें',
    'common.edit': 'संपादित करें',
    'common.delete': 'हटाएं',
    'common.view': 'देखें',
    'common.download': 'डाउनलोड',
    'common.watch': 'देखें',

    // Settings
    'settings.title': 'सेटिंग्स',
    'settings.subtitle': 'अपने सीखने के अनुभव को कस्टमाइज़ करें',
    'settings.profile': 'प्रोफ़ाइल',
    'settings.notifications': 'सूचनाएं',
    'settings.appearance': 'स्वरूप',
    'settings.offline': 'ऑफ़लाइन',
    'settings.privacy': 'निजता',

    // Dashboard
    'dashboard.welcome': 'अपनी पढ़ाई की यात्रा जारी रखने के लिए तैयार हैं?',
    'dashboard.coursesEnrolled': 'नामांकित कोर्स',
    'dashboard.videosWatched': 'देखे गए वीडियो',
    'dashboard.assignmentsDone': 'पूरे किए गए असाइनमेंट',
    'dashboard.averageScore': 'औसत स्कोर',
    'dashboard.currentProgress': 'वर्तमान प्रगति',
    'dashboard.continueWatching': 'देखना जारी रखें',
    'dashboard.continueWatchingDesc': 'जहाँ छोड़ा था वहाँ से शुरू करें',
    'dashboard.upcomingAssignments': 'आगामी असाइनमेंट',
    'dashboard.upcomingAssignmentsDesc': 'इन समय सीमाओं को न चूकें',

    // Defaults
    'default.studentName': 'प्रिया शर्मा',
    'default.email': 'priya.sharma@student.edu',
    'default.phone': '+91 98765 43210',
    'default.school': 'सरकारी हाई स्कूल, नाभा',
    'timezone.ist': 'IST (भारतीय मानक समय)',
  },

  pa: {
    // App Navigation
    'nav.dashboard': 'ਡੈਸ਼ਬੋਰਡ',
    'nav.videoLearning': 'ਵੀਡੀਓ ਸਿਖਲਾਈ',
    'nav.myProfile': 'ਮੇਰਾ ਪ੍ਰੋਫਾਈਲ',
    'nav.courses': 'ਕੋਰਸ',
    'nav.assignments': 'ਅਸਾਈਨਮੈਂਟ',
    'nav.progress': 'ਤਰੱਕੀ',
    'nav.settings': 'ਸੈਟਿੰਗਜ਼',

    // App Header
    'app.title': 'ਸਿੱਖਿਆ ਮਿੱਤਰ',
    'app.subtitle': 'ਡਿਜੀਟਲ ਲਰਨਿੰਗ ਪਲੇਟਫਾਰਮ',
    'app.languageSelector': 'ਭਾਸ਼ਾ',

    // Common
    'common.save': 'ਤਬਦੀਲੀਆਂ ਸੇਵ ਕਰੋ',
    'common.cancel': 'ਰੱਦ ਕਰੋ',
    'common.search': 'ਖੋਜੋ',
    'common.filter': 'ਫਿਲਟਰ',
    'common.all': 'ਸਭ',
    'common.loading': 'ਲੋਡ ਹੋ ਰਿਹਾ ਹੈ...',
    'common.error': 'ਗਲਤੀ',
    'common.success': 'ਸਫਲਤਾ',
    'common.close': 'ਬੰਦ ਕਰੋ',
    'common.open': 'ਖੋਲ੍ਹੋ',
    'common.edit': 'ਸੰਪਾਦਨ ਕਰੋ',
    'common.delete': 'ਮਿਟਾਓ',
    'common.view': 'ਵੇਖੋ',
    'common.download': 'ਡਾਊਨਲੋਡ',
    'common.watch': 'ਦੇਖੋ',

    // Settings
    'settings.title': 'ਸੈਟਿੰਗਜ਼',
    'settings.subtitle': 'ਆਪਣੇ ਸਿਖਲਾਈ ਦੇ ਤਜਰਬੇ ਨੂੰ ਕਸਟਮਾਈਜ਼ ਕਰੋ',
    'settings.profile': 'ਪ੍ਰੋਫਾਈਲ',
    'settings.notifications': 'ਸੂਚਨਾਵਾਂ',
    'settings.appearance': 'ਦਿੱਖ',
    'settings.offline': 'ਆਫਲਾਈਨ',
    'settings.privacy': 'ਪਰਾਈਵੇਸੀ',

    // Dashboard
    'dashboard.welcome': 'ਕੀ ਤੁਸੀਂ ਆਪਣੀ ਸਿੱਖਿਆ ਦੀ ਯਾਤਰਾ ਜਾਰੀ ਰੱਖਣ ਲਈ ਤਿਆਰ ਹੋ?',
    'dashboard.coursesEnrolled': 'ਦਾਖਲ ਕੋਰਸ',
    'dashboard.videosWatched': 'ਦੇਖੇ ਗਏ ਵੀਡੀਓ',
    'dashboard.assignmentsDone': 'ਪੂਰੇ ਕੀਤੇ ਅਸਾਈਨਮੈਂਟ',
    'dashboard.averageScore': 'ਔਸਤ ਸਕੋਰ',
    'dashboard.currentProgress': 'ਮੌਜੂਦਾ ਤਰੱਕੀ',
    'dashboard.continueWatching': 'ਦੇਖਣਾ ਜਾਰੀ ਰੱਖੋ',
    'dashboard.continueWatchingDesc': 'ਜਿੱਥੇ ਛੱਡਿਆ ਸੀ ਉੱਥੋਂ ਸ਼ੁਰੂ ਕਰੋ',
    'dashboard.upcomingAssignments': 'ਆਉਣ ਵਾਲੇ ਅਸਾਈਨਮੈਂਟ',
    'dashboard.upcomingAssignmentsDesc': 'ਇਹਨਾਂ ਸਮਾਂ ਸੀਮਾਵਾਂ ਨੂੰ ਨਾ ਚੁੱਕੋ',

    // Defaults
    'default.studentName': 'ਪ੍ਰਿਆ ਸ਼ਰਮਾ',
    'default.email': 'priya.sharma@student.edu',
    'default.phone': '+91 98765 43210',
    'default.school': 'ਸਰਕਾਰੀ ਹਾਈ ਸਕੂਲ, ਨਾਭਾ',
    'timezone.ist': 'IST (ਭਾਰਤੀ ਮਿਆਰੀ ਸਮਾਂ)',
  }
};

interface LanguageProviderProps {
  children: ReactNode;
}

export function LanguageProvider({ children }: LanguageProviderProps) {
  const [language, setLanguage] = useState<Language>('en');

  const t = (key: string): string => {
    return translations[language]?.[key] || translations.en[key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}

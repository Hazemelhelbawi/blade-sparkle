export const translations = {
  en: {
    appName: "My App",
    home: "Home",
    users: "Users",
    welcome: "Welcome to the App",
    welcomeDescription: "A modern application built with React, TypeScript, and Tailwind CSS. Experience seamless navigation, beautiful design, and powerful functionality.",
    getStarted: "Get Started",
    addUser: "Add User",
    edit: "Edit",
    delete: "Delete",
    bulkDelete: "Bulk Delete",
    name: "Name",
    email: "Email",
    actions: "Actions",
    selectAll: "Select All",
    selected: "selected",
  },
  ar: {
    appName: "تطبيقي",
    home: "الرئيسية",
    users: "المستخدمون",
    welcome: "مرحباً بك في التطبيق",
    welcomeDescription: "تطبيق حديث مبني باستخدام React و TypeScript و Tailwind CSS. استمتع بالتنقل السلس والتصميم الجميل والوظائف القوية.",
    getStarted: "ابدأ الآن",
    addUser: "إضافة مستخدم",
    edit: "تعديل",
    delete: "حذف",
    bulkDelete: "حذف متعدد",
    name: "الاسم",
    email: "البريد الإلكتروني",
    actions: "الإجراءات",
    selectAll: "تحديد الكل",
    selected: "محدد",
  },
};

export type Language = keyof typeof translations;
export type TranslationKey = keyof typeof translations.en;

import Link from 'next/link';
import React from 'react';

export const Footer = ({ lang }: { lang: 'en' | 'ar' }) => {
  const t = lang === 'en' ? {
    privacy: "Privacy Policy",
    terms: "Terms of Use",
    about: "About Us",
    contact: "Contact Us",
    rights: "All rights reserved.",
    desc: "Procurement Vendor Finder"
  } : {
    privacy: "سياسة الخصوصية",
    terms: "شروط الاستخدام",
    about: "عن النظام",
    contact: "اتصل بنا",
    rights: "جميع الحقوق محفوظة.",
    desc: "نظام مكتشف الموردين"
  };

  return (
    <footer className="mt-12 py-8 border-t border-slate-200 dark:border-slate-700 text-center text-slate-500 dark:text-slate-400">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-wrap justify-center gap-6 mb-6">
          <Link href="/about" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">{t.about}</Link>
          <Link href="/privacy" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">{t.privacy}</Link>
          <Link href="/terms" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">{t.terms}</Link>
          <Link href="/contact" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">{t.contact}</Link>
        </div>
        <p>&copy; {new Date().getFullYear()} {t.desc}. {t.rights}</p>
      </div>
    </footer>
  );
};

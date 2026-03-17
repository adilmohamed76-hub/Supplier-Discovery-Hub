'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Globe, ArrowRight, ArrowLeft, Mail, MapPin } from 'lucide-react';

export default function ContactPage() {
  const [lang, setLang] = useState<'en' | 'ar'>('ar');
  
  useEffect(() => {
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
  }, [lang]);

  const t = lang === 'en' ? {
    title: "Contact Us",
    back: "Back to Home",
    content: (
      <div className="space-y-6 leading-relaxed">
        <p className="text-lg">We would love to hear from you! If you have any questions, feedback, or need support regarding the Procurement Vendor Finder, please reach out to us.</p>
        
        <div className="mt-8 space-y-4">
          <div className="flex items-center p-4 bg-slate-50 dark:bg-slate-700/50 rounded-lg border border-slate-200 dark:border-slate-700">
            <Mail className="text-blue-500 mr-4" size={24} />
            <div>
              <h3 className="font-bold text-slate-800 dark:text-slate-100">Email Support</h3>
              <a href="mailto:support@procurementvendor.com" className="text-blue-600 dark:text-blue-400 hover:underline">support@procurementvendor.com</a>
            </div>
          </div>

          <div className="flex items-center p-4 bg-slate-50 dark:bg-slate-700/50 rounded-lg border border-slate-200 dark:border-slate-700">
            <MapPin className="text-blue-500 mr-4" size={24} />
            <div>
              <h3 className="font-bold text-slate-800 dark:text-slate-100">Office Location</h3>
              <p className="text-slate-600 dark:text-slate-300">Global Procurement Hub, Digital City</p>
            </div>
          </div>
        </div>
      </div>
    )
  } : {
    title: "اتصل بنا",
    back: "العودة للرئيسية",
    content: (
      <div className="space-y-6 leading-relaxed">
        <p className="text-lg">يسعدنا أن نسمع منك! إذا كان لديك أي أسئلة أو ملاحظات أو تحتاج إلى دعم بخصوص نظام مكتشف الموردين، يرجى التواصل معنا.</p>
        
        <div className="mt-8 space-y-4">
          <div className="flex items-center p-4 bg-slate-50 dark:bg-slate-700/50 rounded-lg border border-slate-200 dark:border-slate-700">
            <Mail className="text-blue-500 ml-4" size={24} />
            <div>
              <h3 className="font-bold text-slate-800 dark:text-slate-100">الدعم عبر البريد الإلكتروني</h3>
              <a href="mailto:support@procurementvendor.com" className="text-blue-600 dark:text-blue-400 hover:underline">support@procurementvendor.com</a>
            </div>
          </div>

          <div className="flex items-center p-4 bg-slate-50 dark:bg-slate-700/50 rounded-lg border border-slate-200 dark:border-slate-700">
            <MapPin className="text-blue-500 ml-4" size={24} />
            <div>
              <h3 className="font-bold text-slate-800 dark:text-slate-100">موقع المكتب</h3>
              <p className="text-slate-600 dark:text-slate-300">مركز المشتريات العالمي، المدينة الرقمية</p>
            </div>
          </div>
        </div>
      </div>
    )
  };

  return (
    <main className="min-h-screen bg-slate-50 dark:bg-slate-900 py-8">
      <div className="max-w-4xl mx-auto px-4">
        <div className="flex justify-between items-center mb-8">
          <Link href="/" className="flex items-center text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-medium">
            {lang === 'ar' ? <ArrowRight className="ml-2" size={20} /> : <ArrowLeft className="mr-2" size={20} />}
            {t.back}
          </Link>
          <button 
            onClick={() => setLang(lang === 'en' ? 'ar' : 'en')} 
            className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 rounded-lg shadow-sm border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
          >
            <Globe size={16} />
            {lang === 'en' ? 'العربية' : 'English'}
          </button>
        </div>
        
        <div className="bg-white dark:bg-slate-800 p-8 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300">
          <h1 className="text-3xl font-bold mb-8 text-blue-600 dark:text-blue-400 border-b border-slate-200 dark:border-slate-700 pb-4">{t.title}</h1>
          {t.content}
        </div>
      </div>
    </main>
  );
}

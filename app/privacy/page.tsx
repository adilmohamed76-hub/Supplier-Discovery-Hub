'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Globe, ArrowRight, ArrowLeft } from 'lucide-react';

export default function PrivacyPage() {
  const [lang, setLang] = useState<'en' | 'ar'>('ar');
  
  useEffect(() => {
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
  }, [lang]);

  const t = lang === 'en' ? {
    title: "Privacy Policy",
    back: "Back to Home",
    content: (
      <div className="space-y-6 leading-relaxed">
        <p className="text-sm text-slate-500">Last updated: {new Date().toLocaleDateString()}</p>
        
        <section>
          <h2 className="text-xl font-bold mb-3 text-slate-800 dark:text-slate-100">1. Information Collection</h2>
          <p>We collect information you provide directly to us when using the Procurement Vendor Finder. This includes supplier data you manually enter or discover via our AI search tools.</p>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-3 text-slate-800 dark:text-slate-100">2. Google AdSense & Cookies</h2>
          <p className="mb-2">We use third-party advertising companies, including Google, to serve ads when you visit our website.</p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Third party vendors, including Google, use cookies to serve ads based on a user&apos;s prior visits to your website or other websites.</li>
            <li>Google&apos;s use of advertising cookies enables it and its partners to serve ads to your users based on their visit to your sites and/or other sites on the Internet.</li>
            <li>Users may opt out of personalized advertising by visiting <a href="https://www.google.com/settings/ads" className="text-blue-600 dark:text-blue-400 hover:underline" target="_blank" rel="noreferrer">Ads Settings</a>.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-3 text-slate-800 dark:text-slate-100">3. Third-Party Links</h2>
          <p>Our service may contain links to third-party websites. We have no control over and assume no responsibility for the content, privacy policies, or practices of any third-party sites or services.</p>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-3 text-slate-800 dark:text-slate-100">4. Data Security</h2>
          <p>We implement appropriate security measures to protect against unauthorized access, alteration, disclosure, or destruction of your personal information and data stored on our platform.</p>
        </section>
      </div>
    )
  } : {
    title: "سياسة الخصوصية",
    back: "العودة للرئيسية",
    content: (
      <div className="space-y-6 leading-relaxed">
        <p className="text-sm text-slate-500">آخر تحديث: {new Date().toLocaleDateString()}</p>
        
        <section>
          <h2 className="text-xl font-bold mb-3 text-slate-800 dark:text-slate-100">1. جمع المعلومات</h2>
          <p>نحن نجمع المعلومات التي تقدمها مباشرة إلينا عند استخدام نظام مكتشف الموردين. يتضمن ذلك بيانات الموردين التي تدخلها يدويًا أو تكتشفها عبر أدوات البحث بالذكاء الاصطناعي الخاصة بنا.</p>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-3 text-slate-800 dark:text-slate-100">2. إعلانات جوجل (Google AdSense) وملفات تعريف الارتباط</h2>
          <p className="mb-2">نحن نستخدم شركات إعلان كطرف ثالث، بما في ذلك Google، لعرض الإعلانات عندما تزور موقعنا.</p>
          <ul className="list-disc pr-6 space-y-2">
            <li>يستخدم مورّدو الجهات الخارجية، بمن فيهم Google، ملفات تعريف الارتباط (Cookies) لعرض الإعلانات بناءً على الزيارات السابقة للمستخدم لموقعنا الإلكتروني أو لمواقع إلكترونية أخرى.</li>
            <li>يتيح استخدام ملفات تعريف الارتباط للإعلانات لشركة Google وشركائها عرض الإعلانات للمستخدمين استنادًا إلى زياراتهم لمواقعنا و/أو مواقع أخرى على الإنترنت.</li>
            <li>يمكن للمستخدمين إلغاء الاشتراك في الإعلانات المخصصة عن طريق زيارة <a href="https://www.google.com/settings/ads" className="text-blue-600 dark:text-blue-400 hover:underline" target="_blank" rel="noreferrer">إعدادات الإعلانات</a>.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-3 text-slate-800 dark:text-slate-100">3. الروابط الخارجية</h2>
          <p>قد تحتوي خدمتنا على روابط لمواقع جهات خارجية. نحن لا نتحكم ولا نتحمل أي مسؤولية عن المحتوى أو سياسات الخصوصية أو الممارسات الخاصة بأي مواقع أو خدمات تابعة لجهات خارجية.</p>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-3 text-slate-800 dark:text-slate-100">4. أمن البيانات</h2>
          <p>نحن ننفذ تدابير أمنية مناسبة للحماية من الوصول غير المصرح به أو التعديل أو الإفصاح أو الإتلاف لمعلوماتك الشخصية والبيانات المخزنة على منصتنا.</p>
        </section>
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

'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Globe, ArrowRight, ArrowLeft } from 'lucide-react';

export default function AboutPage() {
  const [lang, setLang] = useState<'en' | 'ar'>('ar');
  
  useEffect(() => {
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
  }, [lang]);

  const t = lang === 'en' ? {
    title: "About Us",
    back: "Back to Home",
    content: (
      <div className="space-y-6 leading-relaxed">
        <section>
          <h2 className="text-xl font-bold mb-3 text-slate-800 dark:text-slate-100">Our Mission</h2>
          <p>The Procurement Vendor Finder is an advanced tool designed to empower procurement officers, supply chain managers, and businesses to efficiently discover, manage, and connect with potential B2B suppliers globally.</p>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-3 text-slate-800 dark:text-slate-100">How It Works</h2>
          <p>Powered by cutting-edge Artificial Intelligence (Google Gemini), our platform allows you to perform smart searches for products, services, and companies across different countries. Instead of spending hours manually searching directories, our AI aggregates potential matches instantly.</p>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-3 text-slate-800 dark:text-slate-100">Key Features</h2>
          <ul className="list-disc pl-6 mt-2 space-y-2">
            <li><strong>AI-Powered Discovery:</strong> Find suppliers based on specific product or service requirements.</li>
            <li><strong>Supplier Management:</strong> Track the status of potential vendors from &apos;New&apos; to &apos;Final Approval&apos;.</li>
            <li><strong>Direct Communication:</strong> Instantly draft emails to suppliers directly from the dashboard.</li>
            <li><strong>Professional Sharing:</strong> Share promising supplier profiles with your network on LinkedIn.</li>
          </ul>
        </section>
      </div>
    )
  } : {
    title: "عن النظام",
    back: "العودة للرئيسية",
    content: (
      <div className="space-y-6 leading-relaxed">
        <section>
          <h2 className="text-xl font-bold mb-3 text-slate-800 dark:text-slate-100">مهمتنا</h2>
          <p>نظام &quot;مكتشف الموردين&quot; هو أداة متقدمة مصممة لتمكين مسؤولي المشتريات ومديري سلاسل التوريد والشركات من اكتشاف الموردين المحتملين وإدارتهم والتواصل معهم بكفاءة على مستوى العالم.</p>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-3 text-slate-800 dark:text-slate-100">كيف يعمل النظام</h2>
          <p>بفضل الذكاء الاصطناعي المتطور (Google Gemini)، تتيح لك منصتنا إجراء عمليات بحث ذكية عن المنتجات والخدمات والشركات عبر بلدان مختلفة. بدلاً من قضاء ساعات في البحث اليدوي في الأدلة، يقوم الذكاء الاصطناعي الخاص بنا بتجميع التطابقات المحتملة على الفور.</p>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-3 text-slate-800 dark:text-slate-100">الميزات الرئيسية</h2>
          <ul className="list-disc pr-6 mt-2 space-y-2">
            <li><strong>اكتشاف مدعوم بالذكاء الاصطناعي:</strong> ابحث عن موردين بناءً على متطلبات منتج أو خدمة محددة.</li>
            <li><strong>إدارة الموردين:</strong> تتبع حالة البائعين المحتملين من &quot;جديد&quot; إلى &quot;موافقة نهائية&quot;.</li>
            <li><strong>اتصال مباشر:</strong> قم بصياغة رسائل بريد إلكتروني للموردين فورًا مباشرة من لوحة التحكم.</li>
            <li><strong>مشاركة احترافية:</strong> شارك ملفات تعريف الموردين الواعدين مع شبكتك على LinkedIn.</li>
          </ul>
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

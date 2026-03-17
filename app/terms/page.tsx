'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Globe, ArrowRight, ArrowLeft } from 'lucide-react';

export default function TermsPage() {
  const [lang, setLang] = useState<'en' | 'ar'>('ar');
  
  useEffect(() => {
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
  }, [lang]);

  const t = lang === 'en' ? {
    title: "Terms of Use",
    back: "Back to Home",
    content: (
      <div className="space-y-6 leading-relaxed">
        <p className="text-sm text-slate-500">Last updated: {new Date().toLocaleDateString()}</p>
        
        <section>
          <h2 className="text-xl font-bold mb-3 text-slate-800 dark:text-slate-100">1. Acceptance of Terms</h2>
          <p>By accessing and using the Procurement Vendor Finder, you accept and agree to be bound by the terms and provision of this agreement.</p>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-3 text-slate-800 dark:text-slate-100">2. Use License</h2>
          <p>Permission is granted to temporarily use this application for personal or business procurement purposes. This is the grant of a license, not a transfer of title, and under this license you may not:</p>
          <ul className="list-disc pl-6 mt-2 space-y-1">
            <li>Modify or copy the materials;</li>
            <li>Use the materials for any illegal purpose;</li>
            <li>Attempt to decompile or reverse engineer any software contained on the website;</li>
            <li>Transfer the materials to another person or &quot;mirror&quot; the materials on any other server.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-3 text-slate-800 dark:text-slate-100">3. Disclaimer</h2>
          <p>The materials on Procurement Vendor Finder&apos;s website are provided on an &apos;as is&apos; basis. We make no warranties, expressed or implied, and hereby disclaim and negate all other warranties including, without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights.</p>
          <p className="mt-2">Furthermore, we do not warrant or make any representations concerning the accuracy, likely results, or reliability of the use of the materials on its website or otherwise relating to such materials or on any sites linked to this site. We are not responsible for any business transactions or agreements made between you and the suppliers found through this tool.</p>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-3 text-slate-800 dark:text-slate-100">4. Limitations</h2>
          <p>In no event shall Procurement Vendor Finder or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on the website.</p>
        </section>
      </div>
    )
  } : {
    title: "شروط الاستخدام",
    back: "العودة للرئيسية",
    content: (
      <div className="space-y-6 leading-relaxed">
        <p className="text-sm text-slate-500">آخر تحديث: {new Date().toLocaleDateString()}</p>
        
        <section>
          <h2 className="text-xl font-bold mb-3 text-slate-800 dark:text-slate-100">1. قبول الشروط</h2>
          <p>من خلال الوصول إلى نظام مكتشف الموردين واستخدامه، فإنك تقبل وتوافق على الالتزام بشروط وأحكام هذه الاتفاقية.</p>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-3 text-slate-800 dark:text-slate-100">2. ترخيص الاستخدام</h2>
          <p>يُمنح الإذن باستخدام هذا التطبيق مؤقتًا لأغراض المشتريات الشخصية أو التجارية. هذا منح ترخيص، وليس نقل ملكية، وبموجب هذا الترخيص لا يجوز لك:</p>
          <ul className="list-disc pr-6 mt-2 space-y-1">
            <li>تعديل أو نسخ المواد؛</li>
            <li>استخدام المواد لأي غرض غير قانوني؛</li>
            <li>محاولة فك تجميع أو هندسة عكسية لأي برنامج موجود على الموقع؛</li>
            <li>نقل المواد إلى شخص آخر أو &quot;عكس&quot; المواد على أي خادم آخر.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-3 text-slate-800 dark:text-slate-100">3. إخلاء المسؤولية</h2>
          <p>يتم توفير المواد الموجودة على موقع مكتشف الموردين على أساس &quot;كما هي&quot;. نحن لا نقدم أي ضمانات، صريحة أو ضمنية، ونخلي مسؤوليتنا وننفي بموجب هذا جميع الضمانات الأخرى بما في ذلك، على سبيل المثال لا الحصر، الضمانات الضمنية أو شروط القابلية للتسويق أو الملاءمة لغرض معين أو عدم انتهاك الملكية الفكرية أو أي انتهاك آخر للحقوق.</p>
          <p className="mt-2">علاوة على ذلك، نحن لا نضمن أو نقدم أي إقرارات تتعلق بالدقة أو النتائج المحتملة أو موثوقية استخدام المواد الموجودة على موقعها الإلكتروني أو فيما يتعلق بهذه المواد أو على أي مواقع مرتبطة بهذا الموقع. نحن لسنا مسؤولين عن أي معاملات تجارية أو اتفاقيات تتم بينك وبين الموردين الذين تم العثور عليهم من خلال هذه الأداة.</p>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-3 text-slate-800 dark:text-slate-100">4. القيود</h2>
          <p>لن يتحمل نظام مكتشف الموردين أو موردوه بأي حال من الأحوال المسؤولية عن أي أضرار (بما في ذلك، على سبيل المثال لا الحصر، الأضرار الناجمة عن فقدان البيانات أو الأرباح، أو بسبب انقطاع الأعمال) الناشئة عن استخدام أو عدم القدرة على استخدام المواد الموجودة على الموقع.</p>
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

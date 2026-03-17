'use client';

import React, { useState, useEffect } from 'react';
import { PotentialSupplierForm } from '../components/PotentialSupplierForm';
import { Footer } from '../components/Footer';
import type { PotentialSupplierData, ConfirmationState } from '../types';
import { Globe, LogIn, LogOut, Mail } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { Session } from '@supabase/supabase-js';

export default function Home() {
  const [lang, setLang] = useState<'en' | 'ar'>('ar');
  const [potentialSuppliers, setPotentialSuppliers] = useState<PotentialSupplierData[]>([]);
  const [session, setSession] = useState<Session | null>(null);
  const [isLoading, setIsLoading] = useState(!!supabase);
  const [email, setEmail] = useState('');
  const [isMagicLinkSent, setIsMagicLinkSent] = useState(false);
  const [confirmation, setConfirmation] = useState<ConfirmationState>({
    isOpen: false,
    message: '',
    onConfirm: () => {},
    onCancel: () => {},
  });

  useEffect(() => {
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
  }, [lang]);

  const fetchSuppliers = async (userId: string) => {
    if (!supabase) return;
    setIsLoading(true);
    const { data, error } = await supabase
      .from('suppliers')
      .select('*')
      .eq('user_id', userId);
    
    if (error) {
      console.error('Error fetching suppliers:', error);
    } else if (data) {
      // Map database fields to PotentialSupplierData
      const mapped = data.map(d => ({
        id: d.id,
        supplierName: d.supplier_name,
        country: d.country,
        city: d.city,
        email: d.email,
        phone: d.phone,
        website: d.website,
        productsOffered: d.products_offered || [],
        wechatOrWhatsapp: d.wechat_or_whatsapp,
        status: d.status,
        lastModified: d.last_modified,
        contactPerson: d.contact_person,
        address: d.address,
        notes: d.notes
      }));
      setPotentialSuppliers(mapped);
    }
    setIsLoading(false);
  };

  useEffect(() => {
    if (!supabase) {
      return;
    }

    // Get initial session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      if (session) fetchSuppliers(session.user.id);
      else setIsLoading(false);
    });

    // Listen for auth changes
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      if (session) fetchSuppliers(session.user.id);
      else setPotentialSuppliers([]);
    });

    return () => subscription.unsubscribe();
  }, []);

  const t = lang === 'en' ? {
    confirmTitle: "Confirm",
    cancel: "Cancel",
    confirm: "Confirm",
    promoted: "has been promoted to Final Approval",
    loginGoogle: "Login with Google",
    loginEmail: "Login with Email",
    enterEmail: "Enter your email address",
    sendMagicLink: "Send Magic Link",
    magicLinkSent: "Check your email for the login link!",
    logout: "Logout",
    setupSupabase: "Supabase Setup Required",
    setupDesc: "Please add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY to your environment variables to enable database and authentication.",
    loading: "Loading..."
  } : {
    confirmTitle: "تأكيد",
    cancel: "إلغاء",
    confirm: "تأكيد",
    promoted: "تمت ترقية المورد إلى معتمد نهائياً",
    loginGoogle: "تسجيل الدخول عبر Google",
    loginEmail: "تسجيل الدخول بالبريد الإلكتروني",
    enterEmail: "أدخل بريدك الإلكتروني",
    sendMagicLink: "إرسال رابط الدخول",
    magicLinkSent: "تحقق من بريدك الإلكتروني للحصول على رابط الدخول!",
    logout: "تسجيل الخروج",
    setupSupabase: "مطلوب إعداد Supabase",
    setupDesc: "يرجى إضافة NEXT_PUBLIC_SUPABASE_URL و NEXT_PUBLIC_SUPABASE_ANON_KEY إلى متغيرات البيئة الخاصة بك لتفعيل قاعدة البيانات والمصادقة.",
    loading: "جاري التحميل..."
  };

  const handleLogin = async () => {
    if (!supabase) return;
    await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: window.location.origin
      }
    });
  };

  const handleEmailLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!supabase || !email) return;
    setIsLoading(true);
    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: {
        emailRedirectTo: window.location.origin,
      },
    });
    if (error) {
      alert(error.message);
    } else {
      setIsMagicLinkSent(true);
    }
    setIsLoading(false);
  };

  const handleLogout = async () => {
    if (!supabase) return;
    await supabase.auth.signOut();
  };

  const handleSavePotentialSupplier = async (supplier: PotentialSupplierData) => {
    if (supabase && session) {
      const dbSupplier = {
        id: supplier.id.startsWith('ps-') ? undefined : supplier.id, // Let Supabase generate UUID if it's a new local ID
        user_id: session.user.id,
        supplier_name: supplier.supplierName,
        country: supplier.country,
        city: supplier.city,
        email: supplier.email,
        phone: supplier.phone,
        website: supplier.website,
        products_offered: supplier.productsOffered,
        wechat_or_whatsapp: supplier.wechatOrWhatsapp,
        status: supplier.status,
        last_modified: supplier.lastModified,
        contact_person: supplier.contactPerson,
        address: supplier.address,
        notes: supplier.notes
      };

      if (supplier.id.startsWith('ps-')) {
        // Insert
        const { data, error } = await supabase.from('suppliers').insert([dbSupplier]).select().single();
        if (error) console.error('Error inserting:', error);
        else if (data) {
          supplier.id = data.id; // Update local ID with DB UUID
        }
      } else {
        // Update
        const { error } = await supabase.from('suppliers').update(dbSupplier).eq('id', supplier.id);
        if (error) console.error('Error updating:', error);
      }
    }

    setPotentialSuppliers((prev) => {
      const exists = prev.find((s) => s.id === supplier.id);
      if (exists) {
        return prev.map((s) => (s.id === supplier.id ? supplier : s));
      }
      return [...prev, supplier];
    });
  };

  const handleDeletePotentialSuppliers = async (supplierIds: string[]) => {
    if (supabase && session) {
      const { error } = await supabase.from('suppliers').delete().in('id', supplierIds);
      if (error) console.error('Error deleting:', error);
    }
    setPotentialSuppliers((prev) => prev.filter((s) => !supplierIds.includes(s.id)));
  };

  const handleUpdateDropdownOptions = (field: keyof PotentialSupplierData, value: string) => {
    // Implement if needed
  };

  const handlePromote = (supplier: PotentialSupplierData) => {
    handleSavePotentialSupplier({ ...supplier, status: 'Final Approval', lastModified: new Date().toISOString() });
    alert(`${supplier.supplierName} ${t.promoted}`);
  };

  return (
    <main className="min-h-screen bg-slate-50 dark:bg-slate-900 py-8 flex flex-col">
      <div className="max-w-7xl mx-auto px-4 mb-4 flex justify-between items-center w-full">
        <div>
          {supabase && !session && !isLoading && (
            <button 
              onClick={handleLogin}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg shadow-sm hover:bg-blue-700 transition-colors"
            >
              <LogIn size={16} />
              {t.loginGoogle}
            </button>
          )}
          {supabase && session && (
            <button 
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2 bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200 rounded-lg shadow-sm hover:bg-slate-300 dark:hover:bg-slate-600 transition-colors"
            >
              <LogOut size={16} />
              {t.logout}
            </button>
          )}
        </div>
        <button 
          onClick={() => setLang(lang === 'en' ? 'ar' : 'en')} 
          className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 rounded-lg shadow-sm border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
        >
          <Globe size={16} />
          {lang === 'en' ? 'العربية' : 'English'}
        </button>
      </div>

      <div className="flex-grow">
        {!supabase ? (
          <div className="max-w-3xl mx-auto mt-12 p-8 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-700 rounded-xl text-center">
            <h2 className="text-2xl font-bold text-yellow-800 dark:text-yellow-500 mb-4">{t.setupSupabase}</h2>
            <p className="text-yellow-700 dark:text-yellow-400">{t.setupDesc}</p>
          </div>
        ) : isLoading ? (
          <div className="flex justify-center items-center h-64">
            <p className="text-slate-500 dark:text-slate-400">{t.loading}</p>
          </div>
        ) : !session ? (
          <div className="max-w-3xl mx-auto mt-12 p-8 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-center shadow-sm">
            <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-4">
              {lang === 'en' ? 'Welcome to Procurement Vendor Finder' : 'مرحباً بك في نظام مكتشف الموردين'}
            </h2>
            <p className="text-slate-600 dark:text-slate-400 mb-8">
              {lang === 'en' ? 'Please login to manage your suppliers and access AI discovery tools.' : 'يرجى تسجيل الدخول لإدارة الموردين والوصول إلى أدوات الاكتشاف بالذكاء الاصطناعي.'}
            </p>
            
            <div className="max-w-md mx-auto space-y-6">
              <button 
                onClick={handleLogin}
                className="w-full flex justify-center items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg shadow-sm hover:bg-blue-700 transition-colors text-lg"
              >
                <LogIn size={20} />
                {t.loginGoogle}
              </button>

              <div className="relative flex py-2 items-center">
                <div className="flex-grow border-t border-slate-300 dark:border-slate-600"></div>
                <span className="flex-shrink-0 mx-4 text-slate-400 text-sm">{lang === 'en' ? 'OR' : 'أو'}</span>
                <div className="flex-grow border-t border-slate-300 dark:border-slate-600"></div>
              </div>

              {isMagicLinkSent ? (
                <div className="p-4 bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400 rounded-lg border border-green-200 dark:border-green-800">
                  {t.magicLinkSent}
                </div>
              ) : (
                <form onSubmit={handleEmailLogin} className="space-y-3">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={t.enterEmail}
                    required
                    className="w-full px-4 py-3 border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700 text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none"
                  />
                  <button 
                    type="submit"
                    disabled={isLoading || !email}
                    className="w-full flex justify-center items-center gap-2 px-6 py-3 bg-slate-800 dark:bg-slate-700 text-white rounded-lg shadow-sm hover:bg-slate-900 dark:hover:bg-slate-600 transition-colors text-lg disabled:opacity-50"
                  >
                    <Mail size={20} />
                    {t.sendMagicLink}
                  </button>
                </form>
              )}
            </div>
          </div>
        ) : (
          <PotentialSupplierForm
            potentialSuppliers={potentialSuppliers}
            onSavePotentialSupplier={handleSavePotentialSupplier}
            onDeletePotentialSuppliers={handleDeletePotentialSuppliers}
            updateDropdownOptions={handleUpdateDropdownOptions}
            onPromote={handlePromote}
            setConfirmation={setConfirmation}
            lang={lang}
          />
        )}
      </div>

      {confirmation.isOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-xl max-w-sm w-full">
            <h3 className="text-lg font-bold mb-4 text-slate-800 dark:text-slate-100">{t.confirmTitle}</h3>
            <p className="mb-6 text-slate-600 dark:text-slate-300">{confirmation.message}</p>
            <div className="flex justify-end gap-3">
              <button
                onClick={confirmation.onCancel}
                className="px-4 py-2 bg-slate-200 text-slate-800 rounded hover:bg-slate-300 transition-colors"
              >
                {t.cancel}
              </button>
              <button
                onClick={confirmation.onConfirm}
                className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 transition-colors"
              >
                {t.confirm}
              </button>
            </div>
          </div>
        </div>
      )}
      
      <Footer lang={lang} />
    </main>
  );
}

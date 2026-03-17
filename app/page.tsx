'use client';

import React, { useState, useEffect } from 'react';
import { PotentialSupplierForm } from '../components/PotentialSupplierForm';
import { Footer } from '../components/Footer';
import type { PotentialSupplierData, ConfirmationState } from '../types';
import { Globe } from 'lucide-react';

export default function Home() {
  const [lang, setLang] = useState<'en' | 'ar'>('en');
  const [potentialSuppliers, setPotentialSuppliers] = useState<PotentialSupplierData[]>([]);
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

  const t = lang === 'en' ? {
    confirmTitle: "Confirm",
    cancel: "Cancel",
    confirm: "Confirm",
    promoted: "has been promoted to Final Approval"
  } : {
    confirmTitle: "تأكيد",
    cancel: "إلغاء",
    confirm: "تأكيد",
    promoted: "تمت ترقية المورد إلى معتمد نهائياً"
  };

  const handleSavePotentialSupplier = (supplier: PotentialSupplierData) => {
    setPotentialSuppliers((prev) => {
      const exists = prev.find((s) => s.id === supplier.id);
      if (exists) {
        return prev.map((s) => (s.id === supplier.id ? supplier : s));
      }
      return [...prev, supplier];
    });
  };

  const handleDeletePotentialSuppliers = (supplierIds: string[]) => {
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
    <main className="min-h-screen bg-slate-50 dark:bg-slate-900 py-8">
      <div className="max-w-7xl mx-auto px-4 mb-4 flex justify-end">
         <button 
           onClick={() => setLang(lang === 'en' ? 'ar' : 'en')} 
           className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 rounded-lg shadow-sm border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
         >
           <Globe size={16} />
           {lang === 'en' ? 'العربية' : 'English'}
         </button>
      </div>
      <PotentialSupplierForm
        potentialSuppliers={potentialSuppliers}
        onSavePotentialSupplier={handleSavePotentialSupplier}
        onDeletePotentialSuppliers={handleDeletePotentialSuppliers}
        updateDropdownOptions={handleUpdateDropdownOptions}
        onPromote={handlePromote}
        setConfirmation={setConfirmation}
        lang={lang}
      />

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

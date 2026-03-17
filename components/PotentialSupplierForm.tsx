'use client';

import React, { useState, useEffect, useMemo, useRef } from 'react';
import type { PotentialSupplierData, ConfirmationState } from '../types';
import { DEFAULT_POTENTIAL_SUPPLIER_DATA, POTENTIAL_SUPPLIER_STATUS_OPTIONS, potentialSupplierExcelHeaderMapping } from '../constants';
import * as XLSX from 'xlsx';
import { GoogleGenAI } from "@google/genai";
import { Users, UserPlus, UserCog, UserCheck, Plus, Upload, Download, Sparkles, Search, Link, Mail, Edit, Trash2, Share2, DollarSign } from 'lucide-react';

const StatCard: React.FC<{ title: string; value: number; icon: React.ReactNode; color: string; }> = ({ title, value, icon, color }) => (
    <div className={`bg-white dark:bg-slate-800 p-4 rounded-lg shadow-md flex items-center border-l-4 ${color}`}>
        <div className="p-3 rounded-full bg-slate-100 dark:bg-slate-700 mr-4">{icon}</div>
        <div>
            <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">{title}</p>
            <p className="text-2xl font-bold text-slate-800 dark:text-slate-100">{value}</p>
        </div>
    </div>
);

export const PotentialSupplierForm: React.FC<{
  potentialSuppliers: PotentialSupplierData[];
  onSavePotentialSupplier: (supplier: PotentialSupplierData) => void;
  onDeletePotentialSuppliers: (supplierIds: string[]) => void;
  updateDropdownOptions: (field: keyof PotentialSupplierData, value: string) => void;
  onPromote: (supplier: PotentialSupplierData) => void;
  setConfirmation: React.Dispatch<React.SetStateAction<ConfirmationState>>;
  lang: 'en' | 'ar';
}> = ({
  potentialSuppliers,
  onSavePotentialSupplier,
  onDeletePotentialSuppliers,
  updateDropdownOptions,
  onPromote,
  setConfirmation,
  lang,
}) => {
    const [suppliers, setSuppliers] = useState<PotentialSupplierData[]>(potentialSuppliers);
    const [isLoading, setIsLoading] = useState(false);
    const [searchStatusText, setSearchStatusText] = useState('');
    const [isManualEntryVisible, setIsManualEntryVisible] = useState(false);
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const [editingSupplier, setEditingSupplier] = useState<PotentialSupplierData | null>(null);
    const [manualEntryData, setManualEntryData] = useState<Omit<PotentialSupplierData, 'id' | 'lastModified' | 'status'>>({ supplierName: '', country: '', city: '', email: '', phone: '', wechatOrWhatsapp: '', website: '', productsOffered: [], notes: '', contactPerson: '', address: '' });
    const [newProductOffered, setNewProductOffered] = useState('');
    const [productSearch, setProductSearch] = useState('');
    const [countrySearch, setCountrySearch] = useState('');
    const [supplierNameSearch, setSupplierNameSearch] = useState('');
    const [aiResults, setAiResults] = useState<any[] | null>(null);
    const [filterCompany, setFilterCompany] = useState('');
    const [filterCountry, setFilterCountry] = useState('');
    const [filterSpecialty, setFilterSpecialty] = useState('');
    const importFileRef = useRef<HTMLInputElement>(null);
    const [newProductOfferedInModal, setNewProductOfferedInModal] = useState('');

    const t = {
        en: {
            title: "Supplier Discovery Hub",
            manualAdd: "Manual Add",
            total: "Total Suppliers",
            new: "New",
            underStudy: "Under Study",
            approved: "Approved",
            aiSearch: "AI Search",
            productService: "Product / Service",
            productPlaceholder: "e.g., Computers...",
            country: "Country",
            countryPlaceholder: "e.g., China...",
            smartSearch: "Smart Search",
            searching: "Searching...",
            searchByName: "Search by name...",
            allCountries: "All Countries",
            company: "Company",
            products: "Products",
            status: "Status",
            actions: "Actions",
            noSuppliers: "No suppliers added yet.",
            alreadyExists: "Already Exists",
            addToList: "Add to List",
            emailSupplier: "Email Supplier",
            shareLinkedIn: "Share on LinkedIn",
            edit: "Edit",
            delete: "Delete",
            cancel: "Cancel",
            save: "Save",
            email: "Email",
            website: "Website",
            name: "Name",
            adsense: "Google AdSense Banner Space",
            specialties: "Specialties",
            noEmail: "No email available for this supplier.",
            enterSearch: "Please enter a supplier name or product/service to search.",
            initSearch: "Initializing smart search...",
            sendingRequest: "Sending request to Gemini AI...",
            foundViaAi: "Found via AI search.",
            sureDelete: "Are you sure you want to delete",
            emailSubject: "Inquiry regarding your products/services",
            emailBody: "Hello {name},\n\nWe are interested in your products/services ({products}). Please provide us with your catalog and pricing.\n\nBest regards,\nProcurement Officer",
            city: "City",
            phone: "Phone",
            contactPerson: "Contact Person",
            address: "Address",
            notes: "Notes",
            addProduct: "Add Product",
            productsOffered: "Products Offered",
            enterName: "Please enter supplier name"
        },
        ar: {
            title: "مركز اكتشاف الموردين",
            manualAdd: "إضافة يدوية",
            total: "إجمالي الموردين",
            new: "جديد",
            underStudy: "قيد الدراسة",
            approved: "معتمد",
            aiSearch: "البحث بالذكاء الاصطناعي",
            productService: "المنتج / الخدمة",
            productPlaceholder: "مثال: أجهزة كمبيوتر...",
            country: "الدولة",
            countryPlaceholder: "مثال: الصين...",
            smartSearch: "بحث ذكي",
            searching: "جاري البحث...",
            searchByName: "بحث بالاسم...",
            allCountries: "كل الدول",
            company: "الشركة",
            products: "المنتجات",
            status: "الحالة",
            actions: "الإجراءات",
            noSuppliers: "لا يوجد موردين مضافين بعد.",
            alreadyExists: "موجود مسبقاً",
            addToList: "إضافة للقائمة",
            emailSupplier: "مراسلة المورد",
            shareLinkedIn: "مشاركة على LinkedIn",
            edit: "تعديل",
            delete: "حذف",
            cancel: "إلغاء",
            save: "حفظ",
            email: "البريد الإلكتروني",
            website: "الموقع الإلكتروني",
            name: "الاسم",
            adsense: "مساحة إعلان Google AdSense",
            specialties: "التخصصات",
            noEmail: "لا يوجد بريد إلكتروني لهذا المورد.",
            enterSearch: "الرجاء إدخل اسم المورد أو المنتج/الخدمة للبحث.",
            initSearch: "جاري تهيئة البحث الذكي...",
            sendingRequest: "جاري إرسال الطلب إلى Gemini AI...",
            foundViaAi: "تم الإيجاد عبر البحث الذكي.",
            sureDelete: "هل أنت متأكد من حذف",
            emailSubject: "استفسار بخصوص منتجاتكم/خدماتكم",
            emailBody: "مرحباً {name}،\n\nنحن مهتمون بمنتجاتكم/خدماتكم ({products}). يرجى تزويدنا بالكتالوج والأسعار.\n\nمع أطيب التحيات،\nمسؤول المشتريات",
            city: "المدينة",
            phone: "رقم الهاتف",
            contactPerson: "الشخص المسؤول",
            address: "العنوان",
            notes: "ملاحظات",
            addProduct: "إضافة منتج",
            productsOffered: "المنتجات المقدمة",
            enterName: "يرجى إدخال اسم المورد"
        }
    }[lang];

    const translateStatus = (status: string) => {
        if (lang === 'en') return status;
        switch(status) {
            case 'New': return 'جديد';
            case 'Under Study': return 'قيد الدراسة';
            case 'Final Approval': return 'معتمد نهائياً';
            case 'Rejected': return 'مرفوض';
            default: return status;
        }
    };

    useEffect(() => { setSuppliers(potentialSuppliers); }, [potentialSuppliers]);
    const summaryStats = useMemo(() => ({ total: suppliers.length, new: suppliers.filter(s => s.status === 'New').length, underStudy: suppliers.filter(s => s.status === 'Under Study').length, finalApproval: suppliers.filter(s => s.status === 'Final Approval').length, }), [suppliers]);
    
    const handleAI_Search = async () => {
        if (!productSearch.trim() && !supplierNameSearch.trim()) { alert(t.enterSearch); return; }
        setIsLoading(true); setAiResults(null); setSearchStatusText(t.initSearch);
        try {
            const ai = new GoogleGenAI({ apiKey: process.env.NEXT_PUBLIC_GEMINI_API_KEY });
            let prompt = `Find potential B2B suppliers. `;
            if (supplierNameSearch.trim()) prompt += `The supplier name should be similar to "${supplierNameSearch.trim()}". `;
            if (productSearch.trim()) prompt += `They should supply "${productSearch.trim()}". `;
            if (countrySearch.trim()) prompt += `The supplier should be in or ship from ${countrySearch.trim()}. `;
            prompt += `Return a JSON array of up to 5 objects. Each object must have these exact fields: "company", "country", "city", "email", "phone", "website", "specialties". specialties should be a string of comma-separated values.`;
            setSearchStatusText(t.sendingRequest);
            const result = await ai.models.generateContent({
                model: 'gemini-3-flash-preview',
                contents: prompt,
                config: { responseMimeType: "application/json" }
            });
            const results = JSON.parse(result.text || '[]');
            setAiResults(results.map((s: any) => ({ ...s, renderId: `ai-${Date.now()}-${Math.random()}`, isExisting: suppliers.some(ex => (ex.supplierName || '').toLowerCase() === s.company?.toLowerCase()) })));
        } catch (error) { console.error('AI Search Error:', error); setAiResults([]); } finally { setIsLoading(false); setSearchStatusText(''); }
    };

    const handleAddAiResult = (aiS: any) => { onSavePotentialSupplier({ id: `ps-${Date.now()}-${Math.random()}`, supplierName: aiS.company, country: aiS.country || countrySearch, city: aiS.city || '', email: aiS.email || '', phone: aiS.phone || '', website: aiS.website || '', productsOffered: (Array.isArray(aiS.specialties) ? aiS.specialties : (aiS.specialties || '').split(',')).map((s: any) => String(s).trim()).filter(Boolean), wechatOrWhatsapp: aiS.wechatOrWhatsapp || '', status: 'New', lastModified: new Date().toISOString(), contactPerson: '', address: '', notes: t.foundViaAi, }); setAiResults(p => p ? p.filter(r => r.renderId !== aiS.renderId) : null); };
    const handleStatusChange = (id: string, newS: string) => { const s = suppliers.find(su => su.id === id); if (s) { if (newS === 'Final Approval') onPromote(s); else onSavePotentialSupplier({ ...s, status: newS, lastModified: new Date().toISOString() }); } };
    const filteredSuppliers = useMemo(() => suppliers.filter(s => (!filterCompany || (s.supplierName || '').toLowerCase().includes(filterCompany.toLowerCase())) && (!filterCountry || s.country === filterCountry) && (!filterSpecialty || (s.productsOffered || []).join(', ').toLowerCase().includes(filterSpecialty.toLowerCase()))), [suppliers, filterCompany, filterCountry, filterSpecialty]);
    const allCountries = useMemo(() => [...new Set(suppliers.map(s => s.country).filter(Boolean))].sort(), [suppliers]);
    
    const handleEditClick = (s: PotentialSupplierData) => {
        setEditingSupplier(s);
        setIsEditModalOpen(true);
    };

    const handleShareLinkedIn = (s: PotentialSupplierData) => {
        const url = encodeURIComponent(window.location.href);
        const title = encodeURIComponent(`Check out this supplier: ${s.supplierName}`);
        const summary = encodeURIComponent(`I found a great supplier for ${s.productsOffered.join(', ')} located in ${s.country}.`);
        window.open(`https://www.linkedin.com/shareArticle?mini=true&url=${url}&title=${title}&summary=${summary}&source=ProcurementApp`, '_blank');
    };

    const handleSendEmail = (s: PotentialSupplierData) => {
        if (!s.email) {
            alert(t.noEmail);
            return;
        }
        const subject = encodeURIComponent(t.emailSubject);
        const bodyText = t.emailBody.replace('{name}', s.contactPerson || (lang === 'en' ? 'Team' : 'فريق العمل')).replace('{products}', s.productsOffered.join(', '));
        const body = encodeURIComponent(bodyText);
        window.open(`mailto:${s.email}?subject=${subject}&body=${body}`);
    };

    return (
        <div className="w-full max-w-7xl mx-auto p-4 space-y-6">
            {/* AdSense Placeholder */}
            <div className="w-full h-24 bg-slate-100 dark:bg-slate-800 border border-dashed border-slate-300 dark:border-slate-600 flex items-center justify-center rounded-lg text-slate-400">
                <DollarSign className="mr-2" /> {t.adsense}
            </div>

            {isEditModalOpen && editingSupplier && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"><div className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-xl w-full max-w-3xl overflow-y-auto">
                    <h3 className="text-xl font-bold mb-4">{t.edit}: {editingSupplier.supplierName}</h3>
                    <div className="grid grid-cols-2 gap-4 mb-4">
                        <input type="text" placeholder={t.name} value={editingSupplier.supplierName} onChange={e => setEditingSupplier({...editingSupplier, supplierName: e.target.value})} className="w-full p-2 border rounded dark:bg-slate-700 dark:border-slate-600" />
                        <input type="text" placeholder={t.country} value={editingSupplier.country || ''} onChange={e => setEditingSupplier({...editingSupplier, country: e.target.value})} className="w-full p-2 border rounded dark:bg-slate-700 dark:border-slate-600" />
                        <input type="email" placeholder={t.email} value={editingSupplier.email || ''} onChange={e => setEditingSupplier({...editingSupplier, email: e.target.value})} className="w-full p-2 border rounded dark:bg-slate-700 dark:border-slate-600" />
                        <input type="text" placeholder={t.website} value={editingSupplier.website || ''} onChange={e => setEditingSupplier({...editingSupplier, website: e.target.value})} className="w-full p-2 border rounded dark:bg-slate-700 dark:border-slate-600" />
                    </div>
                    <div className="flex justify-end gap-2 mt-4">
                        <button onClick={() => setIsEditModalOpen(false)} className="px-4 py-2 bg-slate-200 text-slate-800 rounded hover:bg-slate-300">{t.cancel}</button>
                        <button onClick={() => { onSavePotentialSupplier({ ...editingSupplier, lastModified: new Date().toISOString() }); setIsEditModalOpen(false); }} className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">{t.save}</button>
                    </div>
                </div></div>
            )}
            <div className="flex justify-between items-center">
                <h1 className="text-2xl font-bold text-blue-600 dark:text-blue-400">{t.title}</h1>
                <div className="flex gap-2">
                    <button onClick={() => setIsManualEntryVisible(!isManualEntryVisible)} className="flex items-center px-4 py-2 bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded hover:bg-slate-300 dark:hover:bg-slate-600"><Plus size={16} className={lang === 'ar' ? "ml-2" : "mr-2"}/> {t.manualAdd}</button>
                </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <StatCard title={t.total} value={summaryStats.total} icon={<Users/>} color="border-blue-500" />
                <StatCard title={t.new} value={summaryStats.new} icon={<UserPlus/>} color="border-green-500" />
                <StatCard title={t.underStudy} value={summaryStats.underStudy} icon={<UserCog/>} color="border-yellow-500" />
                <StatCard title={t.approved} value={summaryStats.finalApproval} icon={<UserCheck/>} color="border-purple-500" />
            </div>
            
            {isManualEntryVisible && (
                <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700">
                    <h2 className="text-xl font-semibold mb-4 text-slate-800 dark:text-slate-100">{t.manualAdd}</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-4">
                        <input type="text" placeholder={t.name} value={manualEntryData.supplierName} onChange={e => setManualEntryData({...manualEntryData, supplierName: e.target.value})} className="w-full p-2 border rounded dark:bg-slate-700 dark:border-slate-600" />
                        <input type="text" placeholder={t.country} value={manualEntryData.country} onChange={e => setManualEntryData({...manualEntryData, country: e.target.value})} className="w-full p-2 border rounded dark:bg-slate-700 dark:border-slate-600" />
                        <input type="text" placeholder={t.city} value={manualEntryData.city} onChange={e => setManualEntryData({...manualEntryData, city: e.target.value})} className="w-full p-2 border rounded dark:bg-slate-700 dark:border-slate-600" />
                        <input type="email" placeholder={t.email} value={manualEntryData.email} onChange={e => setManualEntryData({...manualEntryData, email: e.target.value})} className="w-full p-2 border rounded dark:bg-slate-700 dark:border-slate-600" />
                        <input type="text" placeholder={t.phone} value={manualEntryData.phone} onChange={e => setManualEntryData({...manualEntryData, phone: e.target.value})} className="w-full p-2 border rounded dark:bg-slate-700 dark:border-slate-600" />
                        <input type="text" placeholder={t.website} value={manualEntryData.website} onChange={e => setManualEntryData({...manualEntryData, website: e.target.value})} className="w-full p-2 border rounded dark:bg-slate-700 dark:border-slate-600" />
                        <input type="text" placeholder={t.contactPerson} value={manualEntryData.contactPerson} onChange={e => setManualEntryData({...manualEntryData, contactPerson: e.target.value})} className="w-full p-2 border rounded dark:bg-slate-700 dark:border-slate-600" />
                        <input type="text" placeholder={t.address} value={manualEntryData.address} onChange={e => setManualEntryData({...manualEntryData, address: e.target.value})} className="w-full p-2 border rounded dark:bg-slate-700 dark:border-slate-600" />
                    </div>
                    <div className="mb-4">
                        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">{t.productsOffered}</label>
                        <div className="flex gap-2 mb-2">
                            <input type="text" placeholder={t.addProduct} value={newProductOffered} onChange={e => setNewProductOffered(e.target.value)} onKeyDown={e => { if(e.key === 'Enter') { e.preventDefault(); if(newProductOffered.trim()) { setManualEntryData({...manualEntryData, productsOffered: [...manualEntryData.productsOffered, newProductOffered.trim()]}); setNewProductOffered(''); } } }} className="flex-1 p-2 border rounded dark:bg-slate-700 dark:border-slate-600" />
                            <button onClick={() => { if(newProductOffered.trim()) { setManualEntryData({...manualEntryData, productsOffered: [...manualEntryData.productsOffered, newProductOffered.trim()]}); setNewProductOffered(''); } }} className="px-4 py-2 bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded hover:bg-slate-300 dark:hover:bg-slate-600">{t.addProduct}</button>
                        </div>
                        <div className="flex flex-wrap gap-2">
                            {manualEntryData.productsOffered.map((p, i) => (
                                <span key={i} className="bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-100 text-xs px-2 py-1 rounded flex items-center gap-1">
                                    {p} <button onClick={() => setManualEntryData({...manualEntryData, productsOffered: manualEntryData.productsOffered.filter((_, idx) => idx !== i)})} className="text-blue-600 dark:text-blue-300 hover:text-blue-900 dark:hover:text-blue-100">&times;</button>
                                </span>
                            ))}
                        </div>
                    </div>
                    <div className="mb-4">
                        <textarea placeholder={t.notes} value={manualEntryData.notes} onChange={e => setManualEntryData({...manualEntryData, notes: e.target.value})} className="w-full p-2 border rounded dark:bg-slate-700 dark:border-slate-600" rows={3}></textarea>
                    </div>
                    <div className="flex justify-end gap-2">
                        <button onClick={() => setIsManualEntryVisible(false)} className="px-4 py-2 bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded hover:bg-slate-300 dark:hover:bg-slate-600">{t.cancel}</button>
                        <button onClick={() => {
                            if (!manualEntryData.supplierName) { alert(t.enterName); return; }
                            onSavePotentialSupplier({
                                ...manualEntryData,
                                id: `ps-${Date.now()}-${Math.random()}`,
                                status: 'New',
                                lastModified: new Date().toISOString()
                            });
                            setManualEntryData({ supplierName: '', country: '', city: '', email: '', phone: '', wechatOrWhatsapp: '', website: '', productsOffered: [], notes: '', contactPerson: '', address: '' });
                            setIsManualEntryVisible(false);
                        }} className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">{t.save}</button>
                    </div>
                </div>
            )}
            
            <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700">
                <h2 className="text-xl font-semibold mb-4 flex items-center text-slate-800 dark:text-slate-100"><Sparkles className={lang === 'ar' ? "ml-2 text-blue-500" : "mr-2 text-blue-500"}/> {t.aiSearch}</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
                    <div>
                        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">{t.productService}</label>
                        <input type="text" value={productSearch} onChange={e => setProductSearch(e.target.value)} placeholder={t.productPlaceholder} className="w-full p-2 border rounded dark:bg-slate-700 dark:border-slate-600" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">{t.country}</label>
                        <input type="text" value={countrySearch} onChange={e => setCountrySearch(e.target.value)} placeholder={t.countryPlaceholder} className="w-full p-2 border rounded dark:bg-slate-700 dark:border-slate-600" />
                    </div>
                    <button onClick={handleAI_Search} disabled={isLoading} className="w-full px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-50 flex justify-center items-center">
                        {isLoading ? searchStatusText || t.searching : <><Search size={16} className={lang === 'ar' ? "ml-2" : "mr-2"}/> {t.smartSearch}</>}
                    </button>
                </div>
                 {aiResults && <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4 max-h-96 overflow-y-auto p-4 bg-slate-50 dark:bg-slate-900/50 rounded-lg border border-slate-200 dark:border-slate-700">
                    {aiResults.map(s => (
                        <div key={s.renderId} className={`p-4 rounded-lg shadow-sm border bg-white dark:bg-slate-800 ${s.isExisting ? 'opacity-60' : ''}`}>
                            <h4 className="font-bold text-lg text-slate-800 dark:text-slate-100">{s.company}</h4>
                            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1"><strong>{t.country}:</strong> {s.country}</p>
                            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1 truncate"><strong>{t.specialties}:</strong> {s.specialties}</p>
                            <div className="mt-4 flex justify-end gap-2">
                                {s.isExisting ? <span className="text-xs font-medium text-green-600 bg-green-100 px-2 py-1 rounded">{t.alreadyExists}</span> : <button onClick={() => handleAddAiResult(s)} className="px-3 py-1 bg-green-600 text-white text-sm rounded hover:bg-green-700">{t.addToList}</button>}
                            </div>
                        </div>
                    ))}
                </div>}
            </div>

            <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden">
                <div className="p-4 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <input type="text" placeholder={t.searchByName} value={filterCompany} onChange={e => setFilterCompany(e.target.value)} className="w-full p-2 border rounded dark:bg-slate-700 dark:border-slate-600"/>
                        <select value={filterCountry} onChange={e => setFilterCountry(e.target.value)} className="w-full p-2 border rounded dark:bg-slate-700 dark:border-slate-600">
                            <option value="">{t.allCountries}</option>
                            {allCountries.map(c => <option key={c} value={c}>{c}</option>)}
                        </select>
                    </div>
                 </div>
                 <div className="overflow-x-auto">
                    <table className="w-full text-sm" style={{ textAlign: lang === 'ar' ? 'right' : 'left' }}>
                        <thead className="bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300">
                            <tr>
                                <th className="p-4 font-semibold">{t.company}</th>
                                <th className="p-4 font-semibold">{t.country}</th>
                                <th className="p-4 font-semibold">{t.products}</th>
                                <th className="p-4 font-semibold">{t.status}</th>
                                <th className="p-4 font-semibold">{t.actions}</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
                            {filteredSuppliers.length === 0 ? (
                                <tr>
                                    <td colSpan={5} className="p-8 text-center text-slate-500">{t.noSuppliers}</td>
                                </tr>
                            ) : filteredSuppliers.map(s => (
                                <tr key={s.id} className="hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors">
                                    <td className="p-4 font-medium text-slate-800 dark:text-slate-200">{s.supplierName}</td>
                                    <td className="p-4 text-slate-600 dark:text-slate-400">{s.country}</td>
                                    <td className="p-4 text-slate-600 dark:text-slate-400 max-w-xs truncate" title={s.productsOffered.join(', ')}>{s.productsOffered.join(', ')}</td>
                                    <td className="p-4">
                                        <select value={s.status} onChange={e => handleStatusChange(s.id, e.target.value)} className="p-1 border rounded text-xs bg-white dark:bg-slate-700 dark:border-slate-600">
                                            {POTENTIAL_SUPPLIER_STATUS_OPTIONS.map(o => <option key={o.value} value={o.value}>{translateStatus(o.label)}</option>)}
                                        </select>
                                    </td>
                                    <td className="p-4 flex gap-2">
                                        <button onClick={() => handleSendEmail(s)} className="p-1.5 text-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/30 rounded" title={t.emailSupplier}><Mail size={16}/></button>
                                        <button onClick={() => handleShareLinkedIn(s)} className="p-1.5 text-blue-700 hover:bg-blue-50 dark:hover:bg-blue-900/30 rounded" title={t.shareLinkedIn}><Share2 size={16}/></button>
                                        <button onClick={() => handleEditClick(s)} className="p-1.5 text-amber-500 hover:bg-amber-50 dark:hover:bg-amber-900/30 rounded" title={t.edit}><Edit size={16}/></button>
                                        <button onClick={() => setConfirmation({ isOpen: true, message: `${t.sureDelete} ${s.supplierName}?`, onConfirm: () => { onDeletePotentialSuppliers([s.id]); setConfirmation({isOpen: false, message: '', onConfirm: ()=>{}, onCancel: ()=>{}}); }, onCancel: () => setConfirmation({isOpen: false, message: '', onConfirm: ()=>{}, onCancel: ()=>{}}) })} className="p-1.5 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/30 rounded" title={t.delete}><Trash2 size={16}/></button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
            
            {/* AdSense Placeholder Bottom */}
            <div className="w-full h-24 bg-slate-100 dark:bg-slate-800 border border-dashed border-slate-300 dark:border-slate-600 flex items-center justify-center rounded-lg text-slate-400">
                <DollarSign className="mr-2" /> {t.adsense}
            </div>
        </div>
    );
};

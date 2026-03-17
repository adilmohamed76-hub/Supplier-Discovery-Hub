export const DEFAULT_POTENTIAL_SUPPLIER_DATA = {
  supplierName: '',
  country: '',
  city: '',
  email: '',
  phone: '',
  wechatOrWhatsapp: '',
  website: '',
  productsOffered: [],
  notes: '',
  contactPerson: '',
  address: '',
  status: 'New',
};

export const POTENTIAL_SUPPLIER_STATUS_OPTIONS = [
  { value: 'New', label: 'New' },
  { value: 'Under Study', label: 'Under Study' },
  { value: 'Final Approval', label: 'Final Approval' },
  { value: 'Rejected', label: 'Rejected' },
];

export const potentialSupplierExcelHeaderMapping = {
  supplierName: 'Supplier Name',
  country: 'Country',
  city: 'City',
  email: 'Email',
  phone: 'Phone',
  website: 'Website',
  status: 'Status',
};

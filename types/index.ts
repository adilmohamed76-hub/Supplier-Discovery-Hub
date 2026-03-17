export interface PotentialSupplierData {
  id: string;
  supplierName: string;
  country: string;
  city: string;
  email: string;
  phone: string;
  wechatOrWhatsapp: string;
  website: string;
  productsOffered: string[];
  notes: string;
  contactPerson: string;
  address: string;
  status: string;
  lastModified: string;
}

export interface ConfirmationState {
  isOpen: boolean;
  message: string;
  onConfirm: () => void;
  onCancel: () => void;
}

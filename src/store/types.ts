export interface Service {
  id: string;
  description: string;
  hours: string;
  ratePerHour: string;
}

export interface BillFormData {
  // Información de la cuenta
  accountNumber: string;
  issueDate: string;
  period: string;

  // Datos del prestador de servicios
  fullName: string;
  idNumber: string;
  address: string;
  phone: string;
  email: string;

  // Datos del contratante
  companyName: string;
  companyNIT: string;
  companyAddress: string;

  // Detalle de servicios (ahora es un array)
  services: Service[];

  // Información bancaria
  bank: string;
  accountType: string;
  bankAccountNumber: string;
  accountHolder: string;

  // Estado del formulario
  isFormComplete: boolean;
}

export interface BillFormStore extends BillFormData {
  // Acciones para actualizar los campos
  updateField: (
    field: keyof Omit<BillFormData, 'services' | 'isFormComplete'>,
    value: string,
  ) => void;
  updateMultipleFields: (
    fields: Partial<Omit<BillFormData, 'services' | 'isFormComplete'>>,
  ) => void;
  resetForm: () => void;

  // Acciones para servicios
  addService: () => void;
  removeService: (id: string) => void;
  updateService: (id: string, field: keyof Service, value: string) => void;

  // Validación
  validateForm: () => boolean;
  checkFormCompletion: () => void;

  // Computed values
  getSubtotal: () => number;
  getTotalValue: () => number;
}

import { create } from 'zustand';
import { BillFormData, BillFormStore } from './types';

const initialState: BillFormData = {
  accountNumber: '',
  issueDate: '',
  period: '',
  fullName: '',
  idNumber: '',
  address: '',
  phone: '',
  email: '',
  companyName: '',
  companyNIT: '',
  companyAddress: '',
  services: [
    {
      id: '1',
      description: '',
      hours: '',
      ratePerHour: '',
    },
  ],
  bank: '',
  accountType: '',
  bankAccountNumber: '',
  accountHolder: '',
  isFormComplete: false,
};

export const useBillFormStore = create<BillFormStore>((set, get) => ({
  ...initialState,

  validateForm: () => {
    const state = get();

    // Validar campos básicos
    const requiredFields = [
      state.accountNumber,
      state.issueDate,
      state.period,
      state.fullName,
      state.idNumber,
      state.address,
      state.phone,
      state.email,
      state.companyName,
      state.companyNIT,
      state.companyAddress,
      state.bank,
      state.accountType,
      state.bankAccountNumber,
      state.accountHolder,
    ];

    const allFieldsFilled = requiredFields.every(
      (field) => field.trim() !== '',
    );

    // Validar que al menos un servicio esté completo
    const atLeastOneServiceComplete = state.services.some(
      (service) =>
        service.description.trim() !== '' &&
        service.hours.trim() !== '' &&
        service.ratePerHour.trim() !== '',
    );

    return allFieldsFilled && atLeastOneServiceComplete;
  },

  checkFormCompletion: () => {
    const isComplete = get().validateForm();
    set({ isFormComplete: isComplete });
  },

  updateField: (field, value) => {
    set((state) => ({
      ...state,
      [field]: value,
    }));
    // Validar después de actualizar
    setTimeout(() => get().checkFormCompletion(), 0);
  },

  updateMultipleFields: (fields) => {
    set((state) => ({
      ...state,
      ...fields,
    }));
    // Validar después de actualizar
    setTimeout(() => get().checkFormCompletion(), 0);
  },

  resetForm: () => set(initialState),

  addService: () => {
    set((state) => ({
      services: [
        ...state.services,
        {
          id: Date.now().toString(),
          description: '',
          hours: '',
          ratePerHour: '',
        },
      ],
    }));
    // Validar después de agregar servicio
    setTimeout(() => get().checkFormCompletion(), 0);
  },

  removeService: (id) => {
    set((state) => ({
      services: state.services.filter((service) => service.id !== id),
    }));
    // Validar después de eliminar servicio
    setTimeout(() => get().checkFormCompletion(), 0);
  },

  updateService: (id, field, value) => {
    set((state) => ({
      services: state.services.map((service) =>
        service.id === id ? { ...service, [field]: value } : service,
      ),
    }));
    // Validar después de actualizar servicio
    setTimeout(() => get().checkFormCompletion(), 0);
  },

  getSubtotal: () => {
    const { services } = get();
    return services.reduce((total, service) => {
      const hoursNum = parseFloat(service.hours) || 0;
      const rateNum = parseFloat(service.ratePerHour) || 0;
      return total + hoursNum * rateNum;
    }, 0);
  },

  getTotalValue: () => {
    return get().getSubtotal();
  },
}));

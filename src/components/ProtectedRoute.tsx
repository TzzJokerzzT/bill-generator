import { ReactNode } from 'react';
import { Navigate } from 'react-router';
import { useBillFormStore } from '../store/BillFormStore';

export const ProtectedRoute = ({ children }: { children: ReactNode }) => {
  const { isFormComplete } = useBillFormStore();

  if (!isFormComplete) {
    return <Navigate to="/" replace />;
  }

  return children;
};

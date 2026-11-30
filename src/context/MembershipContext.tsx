import { createContext, useContext, ReactNode } from 'react';

interface MembershipContextType {
  isPlus: boolean;
  activatePlus: () => void;
  deactivatePlus: () => void;
  discountApplied: boolean;
  applyDiscountCode: (code: string) => boolean;
  discountMessage: string;
}

const MembershipContext = createContext<MembershipContextType | undefined>(undefined);

export function MembershipProvider({ children }: { children: ReactNode }) {
  // Tüm dersler ücretsiz - Plus her zaman aktif
  const isPlus = true;
  const discountApplied = true;
  const discountMessage = 'Tüm dersler ücretsiz!';

  const activatePlus = () => {
    // Artık gerekli değil - her şey ücretsiz
  };

  const deactivatePlus = () => {
    // Artık gerekli değil - her şey ücretsiz
  };

  const applyDiscountCode = (_code: string): boolean => {
    // Tüm dersler zaten ücretsiz
    return true;
  };

  return (
    <MembershipContext.Provider value={{
      isPlus,
      activatePlus,
      deactivatePlus,
      discountApplied,
      applyDiscountCode,
      discountMessage,
    }}>
      {children}
    </MembershipContext.Provider>
  );
}

export function useMembership() {
  const context = useContext(MembershipContext);
  if (!context) {
    throw new Error('useMembership must be used within a MembershipProvider');
  }
  return context;
}

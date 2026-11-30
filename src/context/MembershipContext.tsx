import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface MembershipContextType {
  isPlus: boolean;
  activatePlus: () => void;
  deactivatePlus: () => void;
  discountApplied: boolean;
  applyDiscountCode: (code: string) => boolean;
  discountMessage: string;
}

const MembershipContext = createContext<MembershipContextType | undefined>(undefined);

const VALID_DISCOUNT_CODES: Record<string, string> = {
  'alimerdan': 'Tebrikler! %100 indirim uygulandı. Plus üyelik ücretsiz aktif edildi!',
  'ALIMERDAN': 'Tebrikler! %100 indirim uygulandı. Plus üyelik ücretsiz aktif edildi!',
  'ALİMERDAN': 'Tebrikler! %100 indirim uygulandı. Plus üyelik ücretsiz aktif edildi!',
  'alimerdan2024': 'Tebrikler! %100 indirim uygulandı. Plus üyelik ücretsiz aktif edildi!',
  'MERDAN': '%50 indirim uygulandı!',
  'CODEHUB': '%25 indirim uygulandı!',
};

export function MembershipProvider({ children }: { children: ReactNode }) {
  const [isPlus, setIsPlus] = useState(false);
  const [discountApplied, setDiscountApplied] = useState(false);
  const [discountMessage, setDiscountMessage] = useState('');

  useEffect(() => {
    const saved = localStorage.getItem('codehub_plus');
    if (saved === 'true') {
      setIsPlus(true);
    }
  }, []);

  const activatePlus = () => {
    setIsPlus(true);
    localStorage.setItem('codehub_plus', 'true');
  };

  const deactivatePlus = () => {
    setIsPlus(false);
    setDiscountApplied(false);
    setDiscountMessage('');
    localStorage.removeItem('codehub_plus');
  };

  const applyDiscountCode = (code: string): boolean => {
    const normalizedCode = code.trim().toLowerCase();
    
    if (normalizedCode === 'alimerdan' || normalizedCode === 'alimerdan2024') {
      setDiscountApplied(true);
      setDiscountMessage(VALID_DISCOUNT_CODES['alimerdan']);
      activatePlus();
      return true;
    }
    
    if (VALID_DISCOUNT_CODES[code.trim()]) {
      setDiscountApplied(true);
      setDiscountMessage(VALID_DISCOUNT_CODES[code.trim()]);
      if (code.trim() === 'MERDAN' || code.trim().toLowerCase() === 'merdan') {
        activatePlus();
      }
      return true;
    }

    setDiscountMessage('Geçersiz indirim kodu!');
    return false;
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

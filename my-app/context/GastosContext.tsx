import React, { createContext, useContext, useState } from 'react';

interface Gasto {
  id: string;
  descricao: string;
  valor: number;
}

interface GastosContextType {
  gastos: Gasto[];
  adicionarGasto: (descricao: string, valor: number) => void;
  excluirGasto: (id: string) => void;
}

const GastosContext = createContext<GastosContextType | null>(null);

const gerarId = () => Math.random().toString(36).substring(2, 10);

export function GastosProvider({ children }: { children: React.ReactNode }) {
  const [gastos, setGastos] = useState<Gasto[]>([
    { id: gerarId(), descricao: 'Café da manhã', valor: 18.5 },
    { id: gerarId(), descricao: 'Transporte', valor: 7.0 },
  ]);

  const adicionarGasto = (descricao: string, valor: number) => {
    setGastos((prev) => [{ id: gerarId(), descricao, valor }, ...prev]);
  };

  const excluirGasto = (id: string) => {
    setGastos((prev) => prev.filter((g) => g.id !== id));
  };

  return (
    <GastosContext.Provider value={{ gastos, adicionarGasto, excluirGasto }}>
      {children}
    </GastosContext.Provider>
  );
}

export function useGastos() {
  const ctx = useContext(GastosContext);
  if (!ctx) throw new Error('useGastos deve ser usado dentro de GastosProvider');
  return ctx;
}
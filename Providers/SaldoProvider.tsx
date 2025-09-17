import React, { useState } from "react";
import { SaldoContext } from "../Contex/SaldoContext";
import { Transaccion } from "../Modelos/Transaccion";

interface Props {
  children: React.ReactNode;
}

export const SaldoProvider = ({ children }: Props) => {
  const [saldo, setSaldo] = useState<number>(50000);
  const [transacciones, setTransacciones] = useState<Transaccion[]>([]);

  const depositar = () => {
    const nueva: Transaccion = {
      id: Date.now(),
      tipo: "Depósito",
      monto: 500,
    };
    setSaldo(saldo + 500);
    setTransacciones([...transacciones, nueva]);
  };

  const transferir = (monto: number, destino: string) => {
    if (monto <= 0 || monto > saldo) {
      return false;
    }
    const nueva: Transaccion = {
      id: Date.now(),
      tipo: `Retiro`,
      monto: -monto,
    };
    setSaldo(saldo - monto);
    setTransacciones([...transacciones, nueva]);
    return true;
  };

  return (
    <SaldoContext.Provider value={{ saldo, transacciones, depositar, transferir }}>
      {children}
    </SaldoContext.Provider>
  );
};

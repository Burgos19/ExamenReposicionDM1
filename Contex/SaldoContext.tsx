import React, { createContext } from "react";
import { Transaccion } from "../Modelos/Transaccion";

export interface SaldoContextType {
  saldo: number;
  transacciones: Transaccion[];
  depositar: () => void;
  transferir: (monto: number, destino: string) => boolean;
}

export const SaldoContext = createContext<SaldoContextType>({
  saldo: 0,
  transacciones: [],
  depositar: () => {},
  transferir: () => false,
});

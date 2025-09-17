import React from "react";
import StackNavegacion from "./navegacion/StackNavegacion";
import { SaldoProvider } from "./Providers/SaldoProvider";

export default function App() {
  return (
    <SaldoProvider>
      <StackNavegacion />
    </SaldoProvider>
  );
}

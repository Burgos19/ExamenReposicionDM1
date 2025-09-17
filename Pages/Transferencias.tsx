import React, { useState, useContext } from "react";
import { View, Text, TextInput, Button, Alert, StyleSheet } from "react-native";
import { SaldoContext } from "../Contex/SaldoContext";

const Transferencias = () => {
  const { transferir } = useContext(SaldoContext);
  const [cuenta, setCuenta] = useState("");
  const [monto, setMonto] = useState("");

  const realizarTransferencia = () => {
    const montoNum = parseFloat(monto);
    if (!cuenta || isNaN(montoNum)) {
      Alert.alert("Error", "Debe ingresar una cuenta y monto válido.");
      return;
    }
    const exito = transferir(montoNum, cuenta);
    if (exito) {
      Alert.alert("Éxito", "Transferencia realizada correctamente.");
      setCuenta("");
      setMonto("");
    } else {
      Alert.alert("Error", "Saldo insuficiente para transferir.");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Retiro</Text>
      <TextInput
        style={styles.input}
        placeholder="Ingrese su numero de c8enta"
        value={cuenta}
        onChangeText={setCuenta}
      />

      <TextInput
        style={styles.input}
        placeholder="Ingrese el monto"
        keyboardType="numeric"
        value={monto}
        onChangeText={setMonto}
      />

       <TextInput
        style={styles.input}
        placeholder="Nomnre del destinatario"
        textContentType="nickname"
      />
      <Button title="Transferir" onPress={realizarTransferencia} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center", justifyContent: "center", padding: 20 },
  titulo: { fontSize: 24, fontWeight: "bold", marginBottom: 20 },
  input: { borderWidth: 1, borderColor: "#aaa", borderRadius: 5, padding: 10, width: "80%", marginBottom: 15 }
});

export default Transferencias;

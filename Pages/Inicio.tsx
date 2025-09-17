import React, { useContext } from "react";
import { View, Text, Button, FlatList, StyleSheet } from "react-native";
import { SaldoContext } from "../Contex/SaldoContext";

const Inicio = () => {
  const { saldo, depositar, transacciones } = useContext(SaldoContext);

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>GRACIAS POR USAR MI APP BANCARIA</Text>
      <Text style={styles.saldo}> Tu Saldo Actual Es : L. {saldo}</Text>
      <Button title="Depositar" onPress={depositar} />

      
      <FlatList
        data={transacciones}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <Text style={styles.item}>{item.tipo}: L.{item.monto}</Text>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center", justifyContent: "center", padding: 20 },
  titulo: { fontSize: 24, fontWeight: "bold", marginBottom: 10 },
  saldo: { fontSize: 20, marginVertical: 10 },
  subtitulo: { fontSize: 18, marginTop: 20, fontWeight: "600" },
  item: { fontSize: 16, marginVertical: 4 }
});

export default Inicio;

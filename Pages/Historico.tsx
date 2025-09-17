import React, { useContext } from "react";
import { View, Text, FlatList, StyleSheet } from "react-native";
import { SaldoContext } from "../Contex/SaldoContext";

const Historico = () => {
  const { transacciones } = useContext(SaldoContext);

  const total = transacciones.reduce((acc, t) => acc + t.monto, 0);

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Historial transacciones</Text>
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
  container: { flex: 1, padding: 20 },
  titulo: { fontSize: 22, fontWeight: "bold", marginBottom: 10, textAlign: "center" },
  item: { fontSize: 16, marginVertical: 4 },
  total: { fontSize: 18, fontWeight: "600", marginTop: 20, textAlign: "center" }
});

export default Historico;

import { useState } from "react";
import { View, Text, TextInput, Button, StyleSheet } from "react-native";

export default function App() {
  const [peso, setPeso] = useState("");
  const [altura, setAltura] = useState("");
  const [resultado, setResultado] = useState("");

  function calcular() {
    // Normaliza os valores (troca vírgula por ponto e remove espaços)
    const pesoLimpo = peso.trim().replace(",", ".");
    const alturaLimpo = altura.trim().replace(",", ".");

    // Converte para número
    const p = Number(pesoLimpo);
    const a = Number(alturaLimpo);

    // Validação
    if (!p || !a || isNaN(p) || isNaN(a) || a === 0) {
      setResultado("Insira valores válidos!");
      return;
    }

    // Cálculo do IMC
    const imc = p / (a * a);

    // Classificação
    let classificacao = "";
    if (imc < 18.5) classificacao = "Abaixo do peso";
    else if (imc < 25) classificacao = "Normal";
    else if (imc < 30) classificacao = "Sobrepeso";
    else classificacao = "Obesidade";

    setResultado(`IMC: ${imc.toFixed(2)} - ${classificacao}`);
  }

  function limpar() {
    setPeso("");
    setAltura("");
    setResultado("");
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Calculadora de IMC</Text>

      <TextInput
        style={styles.input}
        placeholder="Altura (m)"
        keyboardType="decimal-pad"
        value={altura}
        onChangeText={setAltura}
      />

      <TextInput
        style={styles.input}
        placeholder="Peso (kg)"
        keyboardType="decimal-pad"
        value={peso}
        onChangeText={setPeso}
      />

      <Button title="Calcular" onPress={calcular} />
      <Text style={styles.resultado}>{resultado}</Text>

      <Button color="gray" title="Limpar" onPress={limpar} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, marginTop: 60 },
  titulo: { fontSize: 28, fontWeight: "bold", textAlign: "center", marginBottom: 30 },
  input: {
    borderWidth: 1,
    borderRadius: 10,
    padding: 10,
    marginBottom: 15,
  },
  resultado: { marginTop: 20, fontSize: 20, fontWeight: "bold" },
});
 
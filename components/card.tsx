import {
  Image,
  ImageSourcePropType,
  StyleSheet,
  Text,
  View,
} from "react-native";

type CardProps = {
  image: ImageSourcePropType;
  titulo: string;
  valor: number;
};

export function Card({ image, titulo, valor }: CardProps) {
  return (
    <View style={styles.card}>
      <Image source={image} style={styles.image} />
      <Text style={styles.titulo}>{titulo}</Text>
      <Text style={styles.valor}>R${valor.toFixed(2)}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: "48%", // Cada card ocupa quase metade da largura do pai
    marginBottom: 20, // Espaço para os cards de baixo
  },
  image: {
    width: "100%", // A imagem ocupa 100% do 48% do card
    height: 180, // Altura fixa para manter o padrão
    borderRadius: 10,
  },
  titulo: {
    color: "#fff", // No fundo escuro, o texto precisa ser claro
    marginTop: 5,
  },
  valor: {
    color: "#fff",
    fontWeight: "bold",
  },
});

import React from "react";
import {
  Image,
  ImageSourcePropType,
  ScrollView,
  StyleSheet,
  Text,
  View
} from "react-native";

// 1. IMPORTAÇÕES DE ÍCONES (O que o professor passou)
import { Feather, Ionicons, MaterialIcons } from "@expo/vector-icons";

// 2. IMPORTAÇÃO DE SEGURANÇA (Para não bater no notch do celular)
import { SafeAreaView } from "react-native-safe-area-context";

// ==========================================================
// 3. DEFINIÇÃO DE PROPS (O "Contrato" do Componente)
// ==========================================================
type CardProps = {
  titulo: string;
  preco: number;
  imagem: ImageSourcePropType; // Aceita require(...) ou {uri: '...'}
  desconto?: string; // O '?' indica que a prop é opcional
};

type NavItemProps = {
  label: string;
  children: React.ReactNode; // Permite passar um componente (ícone) dentro da tag
};

// ==========================================================
// 4. COMPONENTES (Os "Moldes")
// ==========================================================

// Componente de Produto (Card)
function Card({ titulo, preco, imagem, desconto }: CardProps) {
  return (
    <View style={styles.card}>
      {/* Imagens locais SEMPRE precisam de largura e altura no style! */}
      <Image source={imagem} style={styles.cardImage} />

      {desconto && <Text>{desconto}</Text>}

      <Text style={styles.cardTitle} numberOfLines={2}>
        {titulo}
      </Text>
      <Text style={styles.cardPrice}>R$ {preco.toFixed(2)}</Text>
    </View>
  );
}

// Componente de Item da Barra de Navegação
function NavItem({ label, children }: NavItemProps) {
  return (
    <View style={styles.navItem}>
      {children}
      <Text style={styles.navLabel}>{label}</Text>
    </View>
  );
}

// ==========================================================
// 5. TELA PRINCIPAL (Onde tudo se junta)
// ==========================================================
export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      {/* ScrollView Vertical: Envolve o conteúdo que pode crescer */}
      <ScrollView>
        {/* HEADER / BUSCA (Exemplo de Flex Row) */}
        <View style={styles.header}>
          <Text style={{ color: "#fff" }}>Buscar na Shopee...</Text>
        </View>

        {/* GRID DE PRODUTOS (Exemplo de Flex Wrap) */}
        <View style={styles.productGrid}>
          <Card
            titulo="Macbook Air M5 Ultra"
            preco={6991.91}
            imagem={require("./assets/mulher1.png")}
          />
          <Card
            titulo="Carregador de Pilhas"
            preco={107.4}
            imagem={require("./assets/pilhas.png")}
            desconto="-14%"
          />
          {/* Adicione quantos cards quiser aqui... */}
        </View>
      </ScrollView>

      {/* TAB BAR FIXA (Fora do ScrollView para não rolar!) */}
      <View style={styles.tabBar}>
        <NavItem label="Início">
          <MaterialIcons name="home" size={26} color="#e65a37" />
        </NavItem>

        <NavItem label="Oficiais">
          <Feather name="shopping-bag" size={24} color="#555" />
        </NavItem>

        <NavItem label="Notificações">
          <View>
            <Ionicons name="notifications-outline" size={24} color="#555" />
            {/* Exemplo de Badge Manual */}
            <View style={styles.badge}>
              <Text style={styles.badgeText}>38</Text>
            </View>
          </View>
        </NavItem>

        <NavItem label="Eu">
          <Ionicons name="person-outline" size={24} color="#555" />
        </NavItem>
      </View>
    </SafeAreaView>
  );
}

// ==========================================================
// 6. ESTILOS (A "Maquiagem" do App)
// ==========================================================
const styles = StyleSheet.create({
  container: {
    flex: 1, // Ocupa a tela toda
    backgroundColor: "#f5f5f5",
  },
  header: {
    backgroundColor: "#ee4d2d",
    padding: 20,
    flexDirection: "row",
  },
  productGrid: {
    flexDirection: "row", // Cards um ao lado do outro
    flexWrap: "wrap", // Quebra linha quando acaba o espaço
    justifyContent: "space-around", // Distribui o espaço entre cards
    padding: 10,
  },
  card: {
    backgroundColor: "#fff",
    width: "46%", // Quase metade da tela para caber 2 por linha
    marginBottom: 15,
    borderRadius: 8,
    overflow: "hidden", // Garante que a imagem não saia da borda arredondada
  },
  cardImage: {
    width: "100%",
    height: 150,
  },
  cardTitle: {
    padding: 8,
    fontSize: 14,
  },
  cardPrice: {
    paddingHorizontal: 8,
    paddingBottom: 8,
    color: "#ee4d2d",
    fontWeight: "bold",
  },
  tabBar: {
    flexDirection: "row", // Itens da navegação em linha
    height: 65,
    backgroundColor: "#fff",
    borderTopWidth: 1,
    borderTopColor: "#ddd",
    alignItems: "center",
  },
  navItem: {
    flex: 1, // Divide a largura da tela igualmente entre os botões
    alignItems: "center",
  },
  navLabel: {
    fontSize: 10,
    marginTop: 2,
  },
  badge: {
    position: "absolute", // Sobrepõe ao ícone
    right: -6,
    top: -3,
    backgroundColor: "#ee4d2d",
    borderRadius: 10,
    paddingHorizontal: 4,
  },
  badgeText: {
    color: "#fff",
    fontSize: 10,
    fontWeight: "bold",
  },
});

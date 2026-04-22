import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

// Importando seu componente de Card (certifique-se que o caminho está correto)
import { Card } from "@/components/card";

const HomeScreen = () => {
  return (
    <SafeAreaView style={styles.page}>
      {/* --- HEADER E BUSCA (Letra A e B do Mapa) --- */}
      <View style={styles.headerContainer}>
        {/* Barra de Pesquisa Estilizada */}
        <View style={styles.searchBar}>
          <Ionicons
            name="search"
            size={20}
            color="#EE4D2D"
            style={styles.icon}
          />
          <TextInput
            placeholder="Buscar na Shopee"
            placeholderTextColor={"#888"}
            style={styles.input}
          />
          <Ionicons
            name="camera-outline"
            size={20}
            color="#888"
            style={styles.icon}
          />
        </View>

        {/* Filtros Horizontais (Letra B) */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.filterScroll}
        >
          <Text style={styles.filterTextActive}>Para você</Text>
          <Text style={styles.filterText}>Ideias para artes</Text>
          <Text style={styles.filterText}>Tecnologia</Text>
          <Text style={styles.filterText}>Decoração</Text>
          <Text style={styles.filterText}>Moda</Text>
        </ScrollView>
      </View>

      {/* --- ÁREA DE CONTEÚDO ROLÁVEL --- */}
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Banner de Destaque (Simulando a área de ofertas) */}
        <View style={styles.banner}>
          <Text style={styles.bannerText}>Tecnologia até 30% OFF</Text>
        </View>

        {/* GRID DE PRODUTOS (Letra C) */}
        <View style={styles.cardContainer}>
          <Card
            titulo="Apple MacBook "
            image={require("@/assets/mulher1.png")}
            valor={6991.91}
          />
          <Card
            titulo="Carregador de Pilha"
            image={require("@/assets/mulher1.png")} // Use a imagem correta se tiver
            valor={107.4}
          />
          <Card
            titulo="Fashion Style "
            image={require("@/assets/mulher1.png")}
            valor={45.9}
          />
          <Card
            titulo="Fone "
            image={require("@/assets/mulher1.png")}
            valor={129.0}
          />
        </View>

        {/* Espaçamento final para o conteúdo não ficar escondido atrás da TabBar */}
        <View style={{ height: 100 }} />
      </ScrollView>
    </SafeAreaView>
  );
};

export default HomeScreen;

// --- ESTILIZAÇÃO ---
const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: "rgb(39, 39, 39)", // Fundo escuro igual ao seu print
  },
  headerContainer: {
    paddingTop: 10,
    paddingHorizontal: 15,
    backgroundColor: "rgb(39, 39, 39)",
  },
  searchBar: {
    flexDirection: "row",
    backgroundColor: "#fff",
    borderRadius: 4,
    paddingHorizontal: 10,
    height: 40,
    alignItems: "center",
    marginBottom: 15,
  },
  icon: {
    marginHorizontal: 5,
  },
  input: {
    flex: 1,
    color: "#000",
    fontSize: 14,
  },
  filterScroll: {
    flexDirection: "row",
    marginBottom: 10,
  },
  filterText: {
    color: "#aaa",
    marginRight: 25,
    fontSize: 14,
  },
  filterTextActive: {
    color: "#fff",
    marginRight: 25,
    fontSize: 14,
    fontWeight: "bold",
    borderBottomWidth: 2,
    borderBottomColor: "#EE4D2D", // Linha laranja embaixo do ativo
  },
  banner: {
    backgroundColor: "#EE4D2D",
    margin: 15,
    height: 120,
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
  },
  bannerText: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "bold",
  },
  cardContainer: {
    flexDirection: "row",
    flexWrap: "wrap", // Permite que o segundo card vá para o lado
    justifyContent: "space-between", // Coloca um na esquerda e outro na direita
    paddingHorizontal: 15, // Espaçamento nas bordas da tela
    width: "100%", // MUDAR DE 48% PARA 100%
  },
});

import React from "react";
import { SafeAreaView, SectionList, StyleSheet, Text, View, StatusBar,} from "react-native";
import data from "./mocks/data";

type Motorcycle = {
  id: string;
  brand: string;
  model: string;
  year: number;
  category: string;
};
type SectionData = {title: string;data: Motorcycle[];};

function groupByCategory(items: Motorcycle[]): SectionData[] {
 const grouped: { [key: string]: Motorcycle[] } = {};

  items.forEach((item) => {
if (!grouped[item.category]) {
   grouped[item.category] = [];
    }

    grouped[item.category].push(item);
  });
 return Object.keys(grouped).map((category) => ({
    title: category,
    data: grouped[category],
  }));
}

export default function App() {
  const sections = groupByCategory(data);

return (
  <SafeAreaView style={styles.container}>
    <StatusBar barStyle="light-content" />
  <Text style={styles.title}>Lista de Motocicletas</Text>

<SectionList
      sections={sections}
      keyExtractor={(item) => item.id}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.listContent}
      renderItem={({ item }) => (
<View style={styles.card}>
    <Text style={styles.model}>{item.model}</Text>
    <Text style={styles.info}> Marca: {item.brand}</Text>
    <Text style={styles.info}> Ano: {item.year} </Text>
</View>
 )}
  renderSectionHeader={({ section }) => (
<View style={styles.header}>
  <Text style={styles.headerText}>{section.title} </Text>
</View>
)}
/>
</SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#121212",
    paddingTop: 20,
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#fff",
    textAlign: "center",
    marginBottom: 15,
  },

  listContent: {
    paddingBottom: 30,
  },

  header: {
    backgroundColor: "#1f1f1f",
    paddingVertical: 10,
    paddingHorizontal: 15,
    marginTop: 10,
  },

  headerText: {
    color: "#d4006a",
    fontSize: 20,
    fontWeight: "bold",
  },

  card: {
    backgroundColor: "#242424",
    marginHorizontal: 15,
    marginVertical: 6,
    padding: 15,
    borderRadius: 12,
  },

  model: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 5,
  },

  info: {
    color: "#ff26ba",
    fontSize: 15,
  },
});
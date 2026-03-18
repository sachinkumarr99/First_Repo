import { View, Text, StyleSheet } from 'react-native';

const data = [
  {
    animalType: "cat",
    animalData: {
      isHungry: false,
    },
  },
  {
    animalType: "dog",
    animalData: {
      isHungry: true,
    },
  },
];

const AnimalCard = ({ item }) => {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>{item.animalType}</Text>
      <Text>
        {item.animalData.isHungry ? "Hungry 🐾" : "Not Hungry ✅"}
      </Text>
    </View>
  );
};

const HomeScreen = () => {
  return (
    <View style={styles.container}>
      {data.map((item, index) => (
        <AnimalCard key={index} item={item}  />
      ))}
    </View>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
  },
  card: {
    padding: 15,
    borderWidth: 1,
    borderRadius: 8,
    marginBottom: 10,
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
  },
});

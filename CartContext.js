import React, { useState } from 'react';
import { View, Text, TouchableOpacity, FlatList, StyleSheet } from 'react-native';
import productsData from '../data/products.json';
import ProductCard from '../components/ProductCard';

const categories = [
  { id: '1', name: 'Placa de Vídeo', icon: '⚡' },
  { id: '2', name: 'Processador', icon: '🧠' },
  { id: '3', name: 'Monitor', icon: '🖥️' },
  { id: '4', name: 'Memória RAM', icon: '💾' },
  { id: '5', name: 'Gabinete', icon: '🗄️' },
  { id: '6', name: 'Console', icon: '🎮' },
  { id: '7', name: 'Periférico', icon: '⌨️' },
  { id: '8', name: 'Jogos', icon: '🕹️' },
];

const CategoriesScreen = ({ navigation }) => {
  const [selectedCategory, setSelectedCategory] = useState(null);
  
  const filteredProducts = selectedCategory 
    ? productsData.filter(p => p.category.toLowerCase().includes(selectedCategory.toLowerCase()))
    : productsData;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Categorias</Text>

      <FlatList
        data={categories}
        horizontal
        showsHorizontalScrollIndicator={false}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity 
            style={[
              styles.categoryItem, 
              selectedCategory === item.name && styles.selected
            ]}
            onPress={() => setSelectedCategory(item.name)}
          >
            <Text style={styles.categoryIcon}>{item.icon}</Text>
            <Text style={styles.categoryName}>{item.name}</Text>
          </TouchableOpacity>
        )}
        contentContainerStyle={styles.categoriesList}
      />

      <FlatList
        data={filteredProducts}
        renderItem={({ item }) => <ProductCard product={item} navigation={navigation} />}
        keyExtractor={item => item.id.toString()}
        numColumns={2}
        contentContainerStyle={styles.productsList}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#121212' },
  title: { 
    color: '#fff', 
    fontSize: 24, 
    fontWeight: 'bold', 
    margin: 16,
    marginBottom: 8 
  },
  categoriesList: { 
    paddingHorizontal: 12, 
    paddingVertical: 8 
  },
  categoryItem: {
    backgroundColor: '#1e1e1e',
    paddingVertical: 12,
    paddingHorizontal: 6,
    marginRight: 8,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    width: 74,
    height: 86,
  },
  selected: { 
    backgroundColor: '#E30613' 
  },
  categoryIcon: { 
    fontSize: 30, 
    marginBottom: 4 
  },
  categoryName: { 
    color: '#fff', 
    fontSize: 11, 
    textAlign: 'center',
    lineHeight: 12.5,
    fontWeight: '500'
  },
  productsList: { 
    padding: 8 
  },
});

export default CategoriesScreen;
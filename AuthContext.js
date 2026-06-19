import React, { useState, useMemo } from 'react';
import { View, Text, TextInput, FlatList, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import productsData from '../data/products.json';
import ProductCard from '../components/ProductCard';

const SearchScreen = ({ navigation }) => {
  const [searchText, setSearchText] = useState('');

  const filteredProducts = useMemo(() => {
    if (!searchText.trim()) return productsData;
    return productsData.filter(
      (product) =>
        product.name.toLowerCase().includes(searchText.toLowerCase()) ||
        product.category.toLowerCase().includes(searchText.toLowerCase())
    );
  }, [searchText]);

  return (
    <View style={styles.container}>
      <View style={styles.searchContainer}>
        <Ionicons name="search" size={24} color="#888" />
        <TextInput
          style={styles.input}
          placeholder="Buscar produtos na KaBum..."
          placeholderTextColor="#888"
          value={searchText}
          onChangeText={setSearchText}
          autoFocus
        />
      </View>

      {searchText.length > 0 && (
        <Text style={styles.resultText}>
          {filteredProducts.length} resultado
          {filteredProducts.length !== 1 ? 's' : ''}
        </Text>
      )}

      <FlatList
        data={filteredProducts}
        renderItem={({ item }) => (
          <ProductCard product={item} navigation={navigation} />
        )}
        keyExtractor={(item) => item.id.toString()}
        numColumns={2}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          searchText.length > 0 ? (
            <Text style={styles.emptyText}>Nenhum produto encontrado</Text>
          ) : null
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#121212' },
  searchContainer: {
    flexDirection: 'row',
    backgroundColor: '#1e1e1e',
    margin: 16,
    padding: 12,
    borderRadius: 12,
    alignItems: 'center',
  },
  input: {
    flex: 1,
    marginLeft: 12,
    color: '#fff',
    fontSize: 16,
  },
  resultText: {
    color: '#aaa',
    marginHorizontal: 16,
    marginBottom: 8,
  },
  list: {
    padding: 8,
  },
  emptyText: {
    color: '#888',
    textAlign: 'center',
    marginTop: 50,
    fontSize: 16,
  },
});

export default SearchScreen;
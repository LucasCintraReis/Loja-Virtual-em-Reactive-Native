import React, { useState } from 'react';
import { View, Text, FlatList, ScrollView, StyleSheet } from 'react-native';
import productsData from '../data/products.json';
import ProductCard from '../components/ProductCard';

const HomeScreen = ({ navigation }) => {
  const [products] = useState(productsData);

  return (
    <ScrollView style={styles.container}>
      <View style={styles.banner}>
        <Text style={styles.bannerTitle}>BEM VINDO AO ALONSO'S STORE!</Text>
        <Text style={styles.bannerSubtitle}>
          A MELHOR LOJA DE HARDWARE DO BRASIL
        </Text>
        <Text style={styles.bannerPromo}>
          BLACK FRIDAY ANTECIPADA - ATÉ 70% OFF
        </Text>
      </View>

      <Text style={styles.sectionTitle}>🔥 Mais Vendidos</Text>
      <FlatList
        data={products}
        renderItem={({ item }) => (
          <ProductCard product={item} navigation={navigation} />
        )}
        keyExtractor={(item) => item.id.toString()}
        numColumns={2}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
      />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#121212' },
  banner: {
    backgroundColor: '#E30613',
    paddingVertical: 50,
    paddingHorizontal: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bannerTitle: {
    color: '#fff',
    fontSize: 36,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  bannerSubtitle: {
    color: '#fff',
    fontSize: 16,
    marginTop: 8,
    textAlign: 'center',
  },
  bannerPromo: {
    color: '#FFD700',
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 12,
    textAlign: 'center',
  },
  sectionTitle: {
    color: '#fff',
    fontSize: 22,
    fontWeight: 'bold',
    margin: 16,
  },
  list: {
    paddingHorizontal: 8,
    paddingBottom: 20,
  },
});

export default HomeScreen;
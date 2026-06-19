import React, { useContext } from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet, ScrollView, Alert } from 'react-native';
import { CartContext } from '../context/CartContext';
import { Ionicons } from '@expo/vector-icons';

const imageMap = {
  1: require('../assets/PS5.webp'),
  2: require('../assets/PV1.webp'),
  3: require('../assets/RYZEN5.webp'),
  4: require('../assets/MONITOR.webp'),
  5: require('../assets/RAM.webp'),
  6: require('../assets/GABINETE.webp'),
  7: require('../assets/MOUSESONIC.webp'),
  8: require('../assets/GABINETE2.webp'),   
  9: require('../assets/HEADSET.webp'),
  10: require('../assets/PS5SM2.webp'),
  11: require('../assets/LEGOBATMAN.webp'),
  12: require('../assets/RAM2.webp'),
  13: require('../assets/MONITOR2.webp'),
  14: require('../assets/PV2.webp'),
  15: require('../assets/INTEL.webp'),
  16: require('../assets/SONICSWITCH2.webp'),
};

const ProductDetailScreen = ({ route }) => {
  const { product } = route.params;
  const { addToCart } = useContext(CartContext);

  const imageSource = imageMap[product.id] || require('../assets/Alonso.webp');

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    for (let i = 0; i < 5; i++) {
      stars.push(
        <Text key={i} style={{ color: i < fullStars ? '#FFD700' : '#444', fontSize: 22 }}>
          ★
        </Text>
      );
    }
    return stars;
  };

  const handleAddToCart = () => {
    if (!product.inStock) {
      Alert.alert("Produto Esgotado", "Produto esgotado, aguarde para um futuro reestoque", [{ text: "OK" }]);
      return;
    }
    addToCart(product);
    Alert.alert("✅ Sucesso!", `${product.name} foi adicionado ao carrinho`, [{ text: "OK" }]);
  };

  const isOutOfStock = !product.inStock;

  return (
    <ScrollView style={styles.container}>
      <Image 
        source={imageSource} 
        style={styles.image} 
        resizeMode="contain"
      />
      
      {isOutOfStock && (
        <View style={styles.outOfStockBanner}>
          <Text style={styles.outOfStockBannerText}>PRODUTO ESGOTADO</Text>
        </View>
      )}

      <View style={styles.info}>
        <Text style={styles.name}>{product.name}</Text>
        
        <View style={styles.ratingContainer}>
          <View style={{ flexDirection: 'row' }}>{renderStars(product.rating)}</View>
          <Text style={styles.ratingText}> {product.rating}</Text>
        </View>

        <View style={styles.priceRow}>
          {product.oldPrice && <Text style={styles.oldPrice}>R$ {product.oldPrice.toFixed(2)}</Text>}
          <Text style={styles.price}>R$ {product.price.toFixed(2)}</Text>
        </View>

        <TouchableOpacity 
          style={[styles.buyButton, isOutOfStock && styles.buyButtonDisabled]} 
          onPress={handleAddToCart}
          disabled={isOutOfStock}
        >
          <Ionicons name="cart" size={24} color={isOutOfStock ? "#666" : "#fff"} />
          <Text style={[styles.buyText, isOutOfStock && styles.buyTextDisabled]}>
            {isOutOfStock ? "PRODUTO ESGOTADO" : "ADICIONAR AO CARRINHO"}
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#121212' },
  image: { width: '100%', height: 300, backgroundColor: '#fff' },
  outOfStockBanner: {
    backgroundColor: '#E30613',
    padding: 12,
    alignItems: 'center',
  },
  outOfStockBannerText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  info: { padding: 16 },
  name: { color: '#fff', fontSize: 20, fontWeight: 'bold', marginBottom: 12 },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  ratingText: { color: '#aaa', fontSize: 18, marginLeft: 8 },
  priceRow: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 20 },
  oldPrice: { textDecorationLine: 'line-through', color: '#888', fontSize: 16 },
  price: { color: '#E30613', fontSize: 28, fontWeight: 'bold' },
  buyButton: {
    backgroundColor: '#E30613',
    padding: 18,
    borderRadius: 12,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 10,
  },
  buyButtonDisabled: { backgroundColor: '#444' },
  buyText: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
  buyTextDisabled: { color: '#999' },
});

export default ProductDetailScreen;
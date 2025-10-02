import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  FlatList,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation, useRoute } from '@react-navigation/native';

import Card from '../components/Card';
import Button from '../components/Button';
import { Colors } from '../constants/Colors';

interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  isVegetarian?: boolean;
  isSpicy?: boolean;
  isPopular?: boolean;
  prepTime?: number; // minutes
}

interface CartItem extends MenuItem {
  quantity: number;
  notes?: string;
}

interface Restaurant {
  id: string;
  name: string;
  rating: number;
}

export default function MenuScreen() {
  const navigation = useNavigation();
  const route = useRoute();
  const restaurant = route.params?.restaurant as Restaurant || {
    id: '1',
    name: 'Kahve Dünyası',
    rating: 4.5,
  };

  const [selectedCategory, setSelectedCategory] = useState('Kahve');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartVisible, setCartVisible] = useState(false);

  const categories = ['Kahve', 'İçecekler', 'Yemekler', 'Tatlılar', 'Atıştırmalıklar'];

  const menuItems: MenuItem[] = [
    // Kahve
    { id: '1', name: 'Americano', description: 'Sade kahve, sıcak su ile seyreltilmiş', price: 25, image: 'https://images.unsplash.com/photo-1497935586351-b67a49e012bf?w=300', category: 'Kahve', prepTime: 3 },
    { id: '2', name: 'Cappuccino', description: 'Espresso, sıcak süt ve süt köpüğü', price: 32, image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=300', category: 'Kahve', prepTime: 4 },
    { id: '3', name: 'Latte', description: 'Espresso ve bol sıcak süt', price: 35, image: 'https://images.unsplash.com/photo-1561047029-3000c68339ca?w=300', category: 'Kahve', prepTime: 5, isPopular: true },
    { id: '4', name: 'Mocha', description: 'Çikolatalı espresso ve süt', price: 38, image: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=300', category: 'Kahve', prepTime: 6 },
    
    // İçecekler
    { id: '5', name: 'Taze Sıkılmış Portakal', description: 'Günlük taze portakal suyu', price: 28, image: 'https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?w=300', category: 'İçecekler', prepTime: 5, isVegetarian: true },
    { id: '6', name: 'Limonata', description: 'Ev yapımı limonata', price: 22, image: 'https://images.unsplash.com/photo-1621263764928-df1444c5e859?w=300', category: 'İçecekler', prepTime: 3 },
    { id: '7', name: 'Çay', description: 'Türk çayı, demli', price: 12, image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=300', category: 'İçecekler', prepTime: 2 },
    
    // Yemekler
    { id: '8', name: 'Omlet', description: '3 yumurta, peynir, domates, biber', price: 45, image: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?w=300', category: 'Yemekler', prepTime: 8 },
    { id: '9', name: 'Avokado Toast', description: 'Tam buğday ekmeği, avokado, limon', price: 38, image: 'https://images.unsplash.com/photo-1541519227354-08fa5d50c44d?w=300', category: 'Yemekler', prepTime: 6, isVegetarian: true },
    { id: '10', name: 'Club Sandwich', description: 'Tavuk, domates, marul, mayonez', price: 55, image: 'https://images.unsplash.com/photo-1539252554453-80ab65ce3586?w=300', category: 'Yemekler', prepTime: 10 },
    
    // Tatlılar
    { id: '11', name: 'Tiramisu', description: 'İtalyan tatlısı, kahve aromalı', price: 42, image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=300', category: 'Tatlılar', prepTime: 2 },
    { id: '12', name: 'Cheesecake', description: 'New York tarzı cheesecake', price: 38, image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=300', category: 'Tatlılar', prepTime: 2, isPopular: true },
    
    // Atıştırmalıklar
    { id: '13', name: 'Croissant', description: 'Tereyağlı kruvasan', price: 18, image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=300', category: 'Atıştırmalıklar', prepTime: 1 },
    { id: '14', name: 'Muffin', description: 'Çikolata parçacıklı muffin', price: 22, image: 'https://images.unsplash.com/photo-1486427944299-d1955d23e34d?w=300', category: 'Atıştırmalıklar', prepTime: 1 },
  ];

  const filteredItems = menuItems.filter(item => item.category === selectedCategory);

  const getCartTotal = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const getCartItemCount = () => {
    return cart.reduce((total, item) => total + item.quantity, 0);
  };

  const addToCart = (item: MenuItem) => {
    const existingItem = cart.find(cartItem => cartItem.id === item.id);
    
    if (existingItem) {
      setCart(cart.map(cartItem =>
        cartItem.id === item.id
          ? { ...cartItem, quantity: cartItem.quantity + 1 }
          : cartItem
      ));
    } else {
      setCart([...cart, { ...item, quantity: 1 }]);
    }
    
    Alert.alert('Sepete Eklendi', `${item.name} sepete eklendi!`);
  };

  const updateQuantity = (itemId: string, quantity: number) => {
    if (quantity === 0) {
      setCart(cart.filter(item => item.id !== itemId));
    } else {
      setCart(cart.map(item =>
        item.id === itemId ? { ...item, quantity } : item
      ));
    }
  };

  const renderMenuItem = ({ item }: { item: MenuItem }) => (
    <Card style={styles.menuItemCard}>
      <Image source={{ uri: item.image }} style={styles.menuItemImage} />
      
      <View style={styles.menuItemInfo}>
        <View style={styles.menuItemHeader}>
          <Text style={styles.menuItemName}>{item.name}</Text>
          <Text style={styles.menuItemPrice}>₺{item.price}</Text>
        </View>
        
        <Text style={styles.menuItemDescription}>{item.description}</Text>
        
        <View style={styles.menuItemTags}>
          {item.isPopular && (
            <View style={[styles.tag, { backgroundColor: Colors.warning + '20' }]}>
              <Text style={[styles.tagText, { color: Colors.warning }]}>⭐ Popüler</Text>
            </View>
          )}
          {item.isVegetarian && (
            <View style={[styles.tag, { backgroundColor: Colors.secondary + '20' }]}>
              <Text style={[styles.tagText, { color: Colors.secondary }]}>🌱 Vejetaryen</Text>
            </View>
          )}
          {item.isSpicy && (
            <View style={[styles.tag, { backgroundColor: Colors.error + '20' }]}>
              <Text style={[styles.tagText, { color: Colors.error }]}>🌶️ Acılı</Text>
            </View>
          )}
          {item.prepTime && (
            <View style={[styles.tag, { backgroundColor: Colors.info + '20' }]}>
              <Text style={[styles.tagText, { color: Colors.info }]}>⏱️ {item.prepTime}dk</Text>
            </View>
          )}
        </View>
        
        <TouchableOpacity
          style={styles.addToCartButton}
          onPress={() => addToCart(item)}
        >
          <Ionicons name="add-circle" size={24} color={Colors.white} />
          <Text style={styles.addToCartText}>Sepete Ekle</Text>
        </TouchableOpacity>
      </View>
    </Card>
  );

  const renderCategory = ({ item }: { item: string }) => (
    <TouchableOpacity
      style={[
        styles.categoryButton,
        selectedCategory === item && styles.selectedCategoryButton
      ]}
      onPress={() => setSelectedCategory(item)}
    >
      <Text style={[
        styles.categoryText,
        selectedCategory === item && styles.selectedCategoryText
      ]}>
        {item}
      </Text>
    </TouchableOpacity>
  );

  const renderCartItem = ({ item }: { item: CartItem }) => (
    <View style={styles.cartItem}>
      <Image source={{ uri: item.image }} style={styles.cartItemImage} />
      
      <View style={styles.cartItemInfo}>
        <Text style={styles.cartItemName}>{item.name}</Text>
        <Text style={styles.cartItemPrice}>₺{item.price}</Text>
      </View>
      
      <View style={styles.quantityControls}>
        <TouchableOpacity
          style={styles.quantityButton}
          onPress={() => updateQuantity(item.id, item.quantity - 1)}
        >
          <Ionicons name="remove" size={20} color={Colors.primary} />
        </TouchableOpacity>
        
        <Text style={styles.quantityText}>{item.quantity}</Text>
        
        <TouchableOpacity
          style={styles.quantityButton}
          onPress={() => updateQuantity(item.id, item.quantity + 1)}
        >
          <Ionicons name="add" size={20} color={Colors.primary} />
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="arrow-back" size={24} color={Colors.text.primary} />
        </TouchableOpacity>
        
        <View style={styles.headerInfo}>
          <Text style={styles.headerTitle}>{restaurant.name}</Text>
          <View style={styles.headerRating}>
            <Ionicons name="star" size={16} color={Colors.warning} />
            <Text style={styles.ratingText}>{restaurant.rating}</Text>
          </View>
        </View>
        
        <TouchableOpacity
          style={styles.cartButton}
          onPress={() => setCartVisible(!cartVisible)}
        >
          <Ionicons name="basket" size={24} color={Colors.primary} />
          {getCartItemCount() > 0 && (
            <View style={styles.cartBadge}>
              <Text style={styles.cartBadgeText}>{getCartItemCount()}</Text>
            </View>
          )}
        </TouchableOpacity>
      </View>

      {/* Categories */}
      <View style={styles.categoriesContainer}>
        <FlatList
          data={categories}
          renderItem={renderCategory}
          keyExtractor={(item) => item}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoriesList}
        />
      </View>

      {/* Menu Items */}
      <View style={styles.content}>
        <FlatList
          data={filteredItems}
          renderItem={renderMenuItem}
          keyExtractor={(item) => item.id}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.menuList}
        />
      </View>

      {/* Cart Drawer */}
      {cartVisible && (
        <View style={styles.cartDrawer}>
          <View style={styles.cartHeader}>
            <Text style={styles.cartTitle}>Sepetim ({getCartItemCount()})</Text>
            <TouchableOpacity
              style={styles.closeCartButton}
              onPress={() => setCartVisible(false)}
            >
              <Ionicons name="close" size={24} color={Colors.text.primary} />
            </TouchableOpacity>
          </View>
          
          {cart.length > 0 ? (
            <>
              <FlatList
                data={cart}
                renderItem={renderCartItem}
                keyExtractor={(item) => item.id}
                style={styles.cartItemsList}
              />
              
              <View style={styles.cartFooter}>
                <View style={styles.cartTotal}>
                  <Text style={styles.totalText}>Toplam: ₺{getCartTotal().toFixed(2)}</Text>
                </View>
                
                <Button
                  title="Siparişi Tamamla"
                  onPress={() => {
                    setCartVisible(false);
                    navigation.navigate('Cart' as never, { cart, restaurant });
                  }}
                  variant="gradient"
                  size="large"
                />
              </View>
            </>
          ) : (
            <View style={styles.emptyCart}>
              <Ionicons name="basket-outline" size={64} color={Colors.gray[300]} />
              <Text style={styles.emptyCartText}>Sepetiniz boş</Text>
              <Text style={styles.emptyCartSubtext}>Menüden bir ürün seçin</Text>
            </View>
          )}
        </View>
      )}

      {/* Cart Button */}
      {cart.length > 0 && !cartVisible && (
        <TouchableOpacity
          style={styles.floatingCartButton}
          onPress={() => setCartVisible(true)}
        >
          <View style={styles.cartButtonContent}>
            <Ionicons name="basket" size={24} color={Colors.white} />
            <View style={styles.cartButtonInfo}>
              <Text style={styles.cartButtonText}>Sepetim ({getCartItemCount()})</Text>
              <Text style={styles.cartButtonPrice}>₺{getCartTotal().toFixed(2)}</Text>
            </View>
          </View>
        </TouchableOpacity>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  backButton: {
    padding: 8,
    marginRight: 16,
  },
  headerInfo: {
    flex: 1,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: Colors.text.primary,
    marginBottom: 4,
  },
  headerRating: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ratingText: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.text.primary,
    marginLeft: 4,
  },
  cartButton: {
    position: 'relative',
    padding: 8,
  },
  cartBadge: {
    position: 'absolute',
    top: 4,
    right: 4,
    backgroundColor: Colors.error,
    borderRadius: 10,
    minWidth: 20,
    height: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cartBadgeText: {
    fontSize: 12,
    color: Colors.white,
    fontWeight: 'bold',
  },
  categoriesContainer: {
    paddingVertical: 16,
  },
  categoriesList: {
    paddingHorizontal: 24,
  },
  categoryButton: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
    backgroundColor: Colors.gray[100],
    marginRight: 12,
  },
  selectedCategoryButton: {
    backgroundColor: Colors.primary,
  },
  categoryText: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.gray[600],
  },
  selectedCategoryText: {
    color: Colors.white,
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
  },
  menuList: {
    paddingBottom: 100,
  },
  menuItemCard: {
    marginBottom: 16,
    flexDirection: 'row',
    overflow: 'hidden',
  },
  menuItemImage: {
    width: 120,
    height: 120,
    backgroundColor: Colors.gray[200],
  },
  menuItemInfo: {
    flex: 1,
    padding: 16,
    justifyContent: 'space-between',
  },
  menuItemHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  menuItemName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.text.primary,
    flex: 1,
  },
  menuItemPrice: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.primary,
  },
  menuItemDescription: {
    fontSize: 14,
    color: Colors.text.secondary,
    marginBottom: 12,
    lineHeight: 20,
  },
  menuItemTags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginBottom: 12,
  },
  tag: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  tagText: {
    fontSize: 10,
    fontWeight: '600',
  },
  addToCartButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.primary,
    borderRadius: 8,
    paddingVertical: 8,
    paddingHorizontal: 16,
  },
  addToCartText: {
    fontSize: 14,
    color: Colors.white,
    fontWeight: '600',
    marginLeft: 4,
  },
  cartDrawer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: Colors.white,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    maxHeight: '70%',
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 8,
  },
  cartHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  cartTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.text.primary,
  },
  closeCartButton: {
    padding: 8,
  },
  cartItemsList: {
    maxHeight: 300,
  },
  cartItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  cartItemImage: {
    width: 50,
    height: 50,
    borderRadius: 8,
    backgroundColor: Colors.gray[200],
    marginRight: 12,
  },
  cartItemInfo: {
    flex: 1,
  },
  cartItemName: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.text.primary,
    marginBottom: 4,
  },
  cartItemPrice: {
    fontSize: 14,
    color: Colors.primary,
    fontWeight: '600',
  },
  quantityControls: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  quantityButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: Colors.gray[100],
    alignItems: 'center',
    justifyContent: 'center',
  },
  quantityText: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.text.primary,
    marginHorizontal: 16,
    minWidth: 20,
    textAlign: 'center',
  },
  cartFooter: {
    paddingHorizontal: 24,
    paddingVertical: 16,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  cartTotal: {
    alignItems: 'center',
    marginBottom: 16,
  },
  totalText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: Colors.text.primary,
  },
  emptyCart: {
    alignItems: 'center',
    paddingVertical: 40,
  },
  emptyCartText: {
    fontSize: 18,
    fontWeight: '600',
    color: Colors.text.primary,
    marginTop: 16,
    marginBottom: 8,
  },
  emptyCartSubtext: {
    fontSize: 14,
    color: Colors.text.secondary,
  },
  floatingCartButton: {
    position: 'absolute',
    bottom: 20,
    left: 24,
    right: 24,
    backgroundColor: Colors.primary,
    borderRadius: 12,
    paddingHorizontal: 20,
    paddingVertical: 16,
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 8,
  },
  cartButtonContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  cartButtonInfo: {
    flex: 1,
    marginLeft: 12,
  },
  cartButtonText: {
    fontSize: 16,
    color: Colors.white,
    fontWeight: '600',
  },
  cartButtonPrice: {
    fontSize: 14,
    color: Colors.white,
    opacity: 0.8,
  },
});

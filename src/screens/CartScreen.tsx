import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Alert,
  Modal,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation, useRoute } from '@react-navigation/native';

import Card from '../components/Card';
import Button from '../components/Button';
import Input from '../components/Input';
import { Colors } from '../constants/Colors';

interface CartItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  quantity: number;
  notes?: string;
}

interface Restaurant {
  id: string;
  name: string;
  rating: number;
}

interface PaymentMethod {
  id: string;
  type: 'card' | 'digital' | 'bank';
  name: string;
  icon: keyof typeof Ionicons.glyphMap;
  isDefault?: boolean;
}

export default function CartScreen() {
  const navigation = useNavigation();
  const route = useRoute();
  const params = route.params as { cart?: CartItem[]; restaurant?: Restaurant } || {};
  const cart = params.cart || [];
  const restaurant = params.restaurant || {
    id: '1',
    name: 'Kahve Dünyası',
    rating: 4.5,
  };

  const [cartItems, setCartItems] = useState<CartItem[]>(cart);
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState<string>('');
  const [showPaymentMethods, setShowPaymentMethods] = useState(false);
  const [orderNotes, setOrderNotes] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  const [paymentMethods] = useState<PaymentMethod[]>([
    { id: '1', type: 'card', name: 'Kredi Kartı', icon: 'card', isDefault: true },
    { id: '2', type: 'digital', name: 'Apple Pay', icon: 'logo-apple' },
    { id: '3', type: 'digital', name: 'Google Pay', icon: 'logo-google' },
    { id: '4', type: 'bank', name: 'Banka Kartı', icon: 'wallet' },
  ]);

  const getSubtotal = () => {
    return cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const getServiceFee = () => {
    return getSubtotal() * 0.05; // %5 servis ücreti
  };

  const getTotal = () => {
    return getSubtotal() + getServiceFee();
  };

  const updateQuantity = (itemId: string, quantity: number) => {
    if (quantity === 0) {
      setCartItems(cartItems.filter(item => item.id !== itemId));
    } else {
      setCartItems(cartItems.map(item =>
        item.id === itemId ? { ...item, quantity } : item
      ));
    }
  };

  const removeItem = (itemId: string) => {
    Alert.alert(
      'Ürünü Kaldır',
      'Bu ürünü sepetten kaldırmak istediğinizden emin misiniz?',
      [
        { text: 'İptal', style: 'cancel' },
        {
          text: 'Kaldır',
          style: 'destructive',
          onPress: () => setCartItems(cartItems.filter(item => item.id !== itemId)),
        },
      ]
    );
  };

  const handlePayment = async () => {
    if (!selectedPaymentMethod) {
      Alert.alert('Ödeme Yöntemi', 'Lütfen bir ödeme yöntemi seçin.');
      return;
    }

    setIsProcessing(true);

    // Simulate payment processing
    setTimeout(() => {
      setIsProcessing(false);
      Alert.alert(
        'Ödeme Başarılı!',
        'Siparişiniz alındı ve hazırlanmaya başlandı.',
        [
          {
            text: 'Tamam',
            onPress: () => {
              const orderData = {
                orderId: 'ORD-' + Date.now(),
                restaurant,
                items: cartItems,
                total: getTotal(),
                estimatedTime: 25,
              };
              (navigation as any).navigate('OrderTrack', orderData);
            },
          },
        ]
      );
    }, 2000);
  };

  const renderCartItem = (item: CartItem) => (
    <Card key={item.id} style={styles.cartItemCard}>
      <Image source={{ uri: item.image }} style={styles.cartItemImage} />
      
      <View style={styles.cartItemInfo}>
        <View style={styles.cartItemHeader}>
          <Text style={styles.cartItemName}>{item.name}</Text>
          <TouchableOpacity
            style={styles.removeButton}
            onPress={() => removeItem(item.id)}
          >
            <Ionicons name="close-circle" size={20} color={Colors.error} />
          </TouchableOpacity>
        </View>
        
        <Text style={styles.cartItemDescription}>{item.description}</Text>
        
        <View style={styles.cartItemFooter}>
          <Text style={styles.cartItemPrice}>₺{item.price}</Text>
          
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
      </View>
    </Card>
  );

  const renderPaymentMethod = (method: PaymentMethod) => (
    <TouchableOpacity
      key={method.id}
      style={[
        styles.paymentMethodCard,
        selectedPaymentMethod === method.id && styles.selectedPaymentMethod
      ]}
      onPress={() => setSelectedPaymentMethod(method.id)}
    >
      <View style={styles.paymentMethodInfo}>
        <View style={styles.paymentMethodIcon}>
          <Ionicons name={method.icon} size={24} color={Colors.primary} />
        </View>
        <Text style={styles.paymentMethodName}>{method.name}</Text>
      </View>
      
      {selectedPaymentMethod === method.id && (
        <Ionicons name="checkmark-circle" size={24} color={Colors.primary} />
      )}
    </TouchableOpacity>
  );

  if (cartItems.length === 0) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <Ionicons name="arrow-back" size={24} color={Colors.text.primary} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Sepet</Text>
        </View>
        
        <View style={styles.emptyCart}>
          <Ionicons name="basket-outline" size={80} color={Colors.gray[300]} />
          <Text style={styles.emptyCartText}>Sepetiniz boş</Text>
          <Text style={styles.emptyCartSubtext}>Menüden ürün ekleyin</Text>
          <Button
            title="Menüye Dön"
            onPress={() => navigation.goBack()}
            variant="outline"
            style={styles.emptyCartButton}
          />
        </View>
      </SafeAreaView>
    );
  }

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
        <Text style={styles.headerTitle}>Sepet</Text>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Restaurant Info */}
        <Card style={styles.restaurantCard}>
          <Text style={styles.restaurantName}>{restaurant.name}</Text>
          <Text style={styles.restaurantInfo}>
            {cartItems.length} ürün • Tahmini hazırlanma süresi: 20-30 dk
          </Text>
        </Card>

        {/* Cart Items */}
        <View style={styles.cartItemsSection}>
          <Text style={styles.sectionTitle}>Sipariş Detayları</Text>
          {cartItems.map(renderCartItem)}
        </View>

        {/* Order Notes */}
        <Card style={styles.notesCard}>
          <Text style={styles.sectionTitle}>Sipariş Notları</Text>
          <Input
            placeholder="Siparişinizle ilgili özel isteklerinizi yazın..."
            value={orderNotes}
            onChangeText={setOrderNotes}
            multiline
            numberOfLines={3}
            style={styles.notesInput}
          />
        </Card>

        {/* Payment Summary */}
        <Card style={styles.summaryCard}>
          <Text style={styles.sectionTitle}>Ödeme Özeti</Text>
          
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Ara Toplam</Text>
            <Text style={styles.summaryValue}>₺{getSubtotal().toFixed(2)}</Text>
          </View>
          
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Servis Ücreti</Text>
            <Text style={styles.summaryValue}>₺{getServiceFee().toFixed(2)}</Text>
          </View>
          
          <View style={[styles.summaryRow, styles.totalRow]}>
            <Text style={styles.totalLabel}>Toplam</Text>
            <Text style={styles.totalValue}>₺{getTotal().toFixed(2)}</Text>
          </View>
        </Card>

        {/* Payment Method Selection */}
        <Card style={styles.paymentCard}>
          <View style={styles.paymentHeader}>
            <Text style={styles.sectionTitle}>Ödeme Yöntemi</Text>
            <TouchableOpacity onPress={() => setShowPaymentMethods(true)}>
              <Text style={styles.changePaymentText}>Değiştir</Text>
            </TouchableOpacity>
          </View>
          
          {selectedPaymentMethod ? (
            <View style={styles.selectedPaymentInfo}>
              <Ionicons 
                name={paymentMethods.find(m => m.id === selectedPaymentMethod)?.icon || 'card'} 
                size={24} 
                color={Colors.primary} 
              />
              <Text style={styles.selectedPaymentName}>
                {paymentMethods.find(m => m.id === selectedPaymentMethod)?.name}
              </Text>
            </View>
          ) : (
            <TouchableOpacity
              style={styles.selectPaymentButton}
              onPress={() => setShowPaymentMethods(true)}
            >
              <Text style={styles.selectPaymentText}>Ödeme yöntemi seçin</Text>
              <Ionicons name="chevron-forward" size={20} color={Colors.gray[400]} />
            </TouchableOpacity>
          )}
        </Card>

        {/* Bottom Spacing */}
        <View style={styles.bottomSpacing} />
      </ScrollView>

      {/* Bottom Action */}
      <View style={styles.bottomAction}>
        <View style={styles.totalContainer}>
          <Text style={styles.bottomTotalLabel}>Toplam</Text>
          <Text style={styles.bottomTotalValue}>₺{getTotal().toFixed(2)}</Text>
        </View>
        
        <Button
          title={isProcessing ? 'İşleniyor...' : 'Siparişi Tamamla'}
          onPress={handlePayment}
          variant="gradient"
          size="large"
          loading={isProcessing}
          disabled={!selectedPaymentMethod || isProcessing}
        />
      </View>

      {/* Payment Methods Modal */}
      <Modal
        visible={showPaymentMethods}
        animationType="slide"
        presentationStyle="pageSheet"
      >
        <SafeAreaView style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>Ödeme Yöntemi Seçin</Text>
            <TouchableOpacity
              style={styles.closeModalButton}
              onPress={() => setShowPaymentMethods(false)}
            >
              <Ionicons name="close" size={24} color={Colors.text.primary} />
            </TouchableOpacity>
          </View>
          
          <ScrollView style={styles.modalContent}>
            {paymentMethods.map(renderPaymentMethod)}
          </ScrollView>
          
          <View style={styles.modalFooter}>
            <Button
              title="Seç"
              onPress={() => setShowPaymentMethods(false)}
              variant="gradient"
              size="large"
              disabled={!selectedPaymentMethod}
            />
          </View>
        </SafeAreaView>
      </Modal>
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
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: Colors.text.primary,
  },
  scrollView: {
    flex: 1,
    paddingHorizontal: 24,
  },
  restaurantCard: {
    marginTop: 16,
    marginBottom: 16,
    padding: 16,
  },
  restaurantName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.text.primary,
    marginBottom: 4,
  },
  restaurantInfo: {
    fontSize: 14,
    color: Colors.text.secondary,
  },
  cartItemsSection: {
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.text.primary,
    marginBottom: 16,
  },
  cartItemCard: {
    marginBottom: 12,
    flexDirection: 'row',
    padding: 16,
  },
  cartItemImage: {
    width: 80,
    height: 80,
    borderRadius: 12,
    backgroundColor: Colors.gray[200],
  },
  cartItemInfo: {
    flex: 1,
    marginLeft: 16,
    justifyContent: 'space-between',
  },
  cartItemHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  cartItemName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.text.primary,
    flex: 1,
  },
  removeButton: {
    padding: 4,
  },
  cartItemDescription: {
    fontSize: 14,
    color: Colors.text.secondary,
    marginBottom: 12,
  },
  cartItemFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cartItemPrice: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.primary,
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
  notesCard: {
    marginBottom: 16,
    padding: 16,
  },
  notesInput: {
    marginBottom: 0,
  },
  summaryCard: {
    marginBottom: 16,
    padding: 16,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  summaryLabel: {
    fontSize: 16,
    color: Colors.text.secondary,
  },
  summaryValue: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.text.primary,
  },
  totalRow: {
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    paddingTop: 12,
    marginTop: 8,
  },
  totalLabel: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.text.primary,
  },
  totalValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.primary,
  },
  paymentCard: {
    marginBottom: 16,
    padding: 16,
  },
  paymentHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  changePaymentText: {
    fontSize: 14,
    color: Colors.primary,
    fontWeight: '600',
  },
  selectedPaymentInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  selectedPaymentName: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.text.primary,
    marginLeft: 12,
  },
  selectPaymentButton: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
  },
  selectPaymentText: {
    fontSize: 16,
    color: Colors.gray[600],
  },
  bottomSpacing: {
    height: 100,
  },
  bottomAction: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: Colors.white,
    paddingHorizontal: 24,
    paddingVertical: 16,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  totalContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  bottomTotalLabel: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.text.primary,
  },
  bottomTotalValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: Colors.primary,
  },
  emptyCart: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  emptyCartText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: Colors.text.primary,
    marginTop: 24,
    marginBottom: 8,
  },
  emptyCartSubtext: {
    fontSize: 16,
    color: Colors.text.secondary,
    textAlign: 'center',
    marginBottom: 32,
  },
  emptyCartButton: {
    paddingHorizontal: 32,
  },
  modalContainer: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: Colors.text.primary,
  },
  closeModalButton: {
    padding: 8,
  },
  modalContent: {
    flex: 1,
    paddingHorizontal: 24,
    paddingVertical: 16,
  },
  paymentMethodCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    backgroundColor: Colors.white,
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  selectedPaymentMethod: {
    borderColor: Colors.primary,
    backgroundColor: Colors.primary + '10',
  },
  paymentMethodInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  paymentMethodIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.gray[100],
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  paymentMethodName: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.text.primary,
  },
  modalFooter: {
    paddingHorizontal: 24,
    paddingVertical: 16,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
});

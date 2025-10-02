import React, { useState, useEffect } from 'react';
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

interface OrderItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
}

interface Order {
  id: string;
  restaurantName: string;
  restaurantImage: string;
  items: OrderItem[];
  total: number;
  status: 'preparing' | 'ready' | 'delivered' | 'completed';
  orderTime: string;
  estimatedTime: number;
  tableNumber?: number;
  notes?: string;
  rating?: number;
}

interface OrderStep {
  id: string;
  title: string;
  description: string;
  icon: keyof typeof Ionicons.glyphMap;
  completed: boolean;
  active: boolean;
  time?: string;
}

export default function OrderTrackScreen() {
  const navigation = useNavigation();
  const route = useRoute();
  
  // Get order data from route params (if coming from cart)
  const orderData = route.params as {
    orderId?: string;
    restaurant?: { id: string; name: string; rating: number };
    items?: OrderItem[];
    total?: number;
    estimatedTime?: number;
  };

  const [activeTab, setActiveTab] = useState<'current' | 'history'>('current');
  const [orders, setOrders] = useState<Order[]>([
    // Current orders (active)
    {
      id: orderData?.orderId || 'ORD-001',
      restaurantName: orderData?.restaurant?.name || 'Kahve Dünyası',
      restaurantImage: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=400',
      items: orderData?.items || [
        { id: '1', name: 'Latte', price: 35, quantity: 1, image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=300' },
        { id: '2', name: 'Croissant', price: 18, quantity: 2, image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=300' },
      ],
      total: orderData?.total || 71,
      status: 'preparing',
      orderTime: new Date().toISOString(),
      estimatedTime: orderData?.estimatedTime || 25,
      tableNumber: 5,
      notes: 'Ekstra sıcak olsun lütfen',
    },
    // History orders
    {
      id: 'ORD-002',
      restaurantName: 'Burger Palace',
      restaurantImage: 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=400',
      items: [
        { id: '3', name: 'Cheeseburger', price: 65, quantity: 1, image: 'https://images.unsplash.com/photo-1539252554453-80ab65ce3586?w=300' },
        { id: '4', name: 'Patates', price: 25, quantity: 1, image: 'https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=300' },
      ],
      total: 90,
      status: 'completed',
      orderTime: '2024-01-14T18:30:00Z',
      estimatedTime: 20,
      rating: 5,
    },
    {
      id: 'ORD-003',
      restaurantName: 'Pizza Corner',
      restaurantImage: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400',
      items: [
        { id: '5', name: 'Margherita Pizza', price: 95, quantity: 1, image: 'https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?w=300' },
        { id: '6', name: 'Kola', price: 15, quantity: 2, image: 'https://images.unsplash.com/photo-1581636625402-29b2a704ef13?w=300' },
      ],
      total: 125,
      status: 'completed',
      orderTime: '2024-01-13T19:15:00Z',
      estimatedTime: 30,
      rating: 4,
    },
  ]);

  const currentOrders = orders.filter(order => order.status !== 'completed');
  const historyOrders = orders.filter(order => order.status === 'completed');

  const getOrderSteps = (order: Order): OrderStep[] => {
    const steps: OrderStep[] = [
      {
        id: '1',
        title: 'Sipariş Alındı',
        description: 'Siparişiniz alındı ve onaylandı',
        icon: 'checkmark-circle',
        completed: true,
        active: false,
        time: order.orderTime,
      },
      {
        id: '2',
        title: 'Hazırlanıyor',
        description: 'Siparişiniz hazırlanıyor',
        icon: 'restaurant',
        completed: order.status === 'ready' || order.status === 'delivered' || order.status === 'completed',
        active: order.status === 'preparing',
      },
      {
        id: '3',
        title: 'Hazır',
        description: 'Siparişiniz hazır, teslim edilebilir',
        icon: 'checkmark-done',
        completed: order.status === 'delivered' || order.status === 'completed',
        active: order.status === 'ready',
      },
      {
        id: '4',
        title: 'Teslim Edildi',
        description: 'Siparişiniz başarıyla teslim edildi',
        icon: 'person',
        completed: order.status === 'completed',
        active: order.status === 'delivered',
      },
    ];
    
    return steps;
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'preparing': return Colors.warning;
      case 'ready': return Colors.info;
      case 'delivered': return Colors.secondary;
      case 'completed': return Colors.success;
      default: return Colors.gray[400];
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'preparing': return 'Hazırlanıyor';
      case 'ready': return 'Hazır';
      case 'delivered': return 'Teslim Edildi';
      case 'completed': return 'Tamamlandı';
      default: return 'Bilinmiyor';
    }
  };

  const getRemainingTime = (order: Order) => {
    const orderTime = new Date(order.orderTime);
    const now = new Date();
    const elapsed = Math.floor((now.getTime() - orderTime.getTime()) / 60000); // minutes
    const remaining = order.estimatedTime - elapsed;
    return Math.max(0, remaining);
  };

  const handleRateOrder = (orderId: string) => {
    Alert.alert(
      'Sipariş Değerlendirmesi',
      'Bu siparişi nasıl değerlendirirsiniz?',
      [
        { text: 'İptal', style: 'cancel' },
        { text: '⭐ 1', onPress: () => updateOrderRating(orderId, 1) },
        { text: '⭐⭐ 2', onPress: () => updateOrderRating(orderId, 2) },
        { text: '⭐⭐⭐ 3', onPress: () => updateOrderRating(orderId, 3) },
        { text: '⭐⭐⭐⭐ 4', onPress: () => updateOrderRating(orderId, 4) },
        { text: '⭐⭐⭐⭐⭐ 5', onPress: () => updateOrderRating(orderId, 5) },
      ]
    );
  };

  const updateOrderRating = (orderId: string, rating: number) => {
    setOrders(orders.map(order =>
      order.id === orderId ? { ...order, rating } : order
    ));
    Alert.alert('Teşekkürler!', 'Değerlendirmeniz kaydedildi.');
  };

  const handleReorder = (order: Order) => {
    Alert.alert(
      'Tekrar Sipariş',
      `${order.restaurantName} için aynı siparişi tekrar vermek istiyor musunuz?`,
      [
        { text: 'İptal', style: 'cancel' },
        {
          text: 'Evet',
          onPress: () => navigation.navigate('Restaurant' as never),
        },
      ]
    );
  };

  const renderOrderStep = (step: OrderStep, index: number) => (
    <View key={step.id} style={styles.stepContainer}>
      <View style={styles.stepIndicator}>
        <View style={[
          styles.stepIcon,
          {
            backgroundColor: step.completed ? Colors.secondary : 
                           step.active ? Colors.primary : Colors.gray[200],
          }
        ]}>
          <Ionicons
            name={step.icon}
            size={20}
            color={step.completed || step.active ? Colors.white : Colors.gray[400]}
          />
        </View>
        
        {index < getOrderSteps(orders[0]).length - 1 && (
          <View style={[
            styles.stepLine,
            { backgroundColor: step.completed ? Colors.secondary : Colors.gray[200] }
          ]} />
        )}
      </View>
      
      <View style={styles.stepContent}>
        <Text style={[
          styles.stepTitle,
          { color: step.active ? Colors.primary : Colors.text.primary }
        ]}>
          {step.title}
        </Text>
        <Text style={styles.stepDescription}>{step.description}</Text>
        {step.time && (
          <Text style={styles.stepTime}>
            {new Date(step.time).toLocaleTimeString('tr-TR', { 
              hour: '2-digit', 
              minute: '2-digit' 
            })}
          </Text>
        )}
      </View>
    </View>
  );

  const renderOrderItem = ({ item }: { item: OrderItem }) => (
    <View style={styles.orderItem}>
      <Image source={{ uri: item.image }} style={styles.orderItemImage} />
      <View style={styles.orderItemInfo}>
        <Text style={styles.orderItemName}>{item.name}</Text>
        <Text style={styles.orderItemQuantity}>Adet: {item.quantity}</Text>
      </View>
      <Text style={styles.orderItemPrice}>₺{item.price * item.quantity}</Text>
    </View>
  );

  const renderOrder = ({ item }: { item: Order }) => (
    <Card style={styles.orderCard}>
      {/* Order Header */}
      <View style={styles.orderHeader}>
        <Image source={{ uri: item.restaurantImage }} style={styles.restaurantImage} />
        <View style={styles.orderInfo}>
          <Text style={styles.restaurantName}>{item.restaurantName}</Text>
          <Text style={styles.orderId}>#{item.id}</Text>
          <View style={styles.orderMeta}>
            <Text style={styles.orderTime}>
              {new Date(item.orderTime).toLocaleDateString('tr-TR', {
                day: '2-digit',
                month: '2-digit',
                year: 'numeric',
                hour: '2-digit',
                minute: '2-digit',
              })}
            </Text>
            {item.tableNumber && (
              <Text style={styles.tableInfo}>• Masa {item.tableNumber}</Text>
            )}
          </View>
        </View>
        <View style={[styles.statusBadge, { backgroundColor: getStatusColor(item.status) }]}>
          <Text style={styles.statusText}>{getStatusText(item.status)}</Text>
        </View>
      </View>

      {/* Order Items */}
      <View style={styles.orderItems}>
        <FlatList
          data={item.items}
          renderItem={renderOrderItem}
          keyExtractor={(orderItem) => orderItem.id}
          scrollEnabled={false}
        />
      </View>

      {/* Order Notes */}
      {item.notes && (
        <View style={styles.orderNotes}>
          <Text style={styles.notesLabel}>Notlar:</Text>
          <Text style={styles.notesText}>{item.notes}</Text>
        </View>
      )}

      {/* Order Footer */}
      <View style={styles.orderFooter}>
        <View style={styles.totalContainer}>
          <Text style={styles.totalLabel}>Toplam:</Text>
          <Text style={styles.totalValue}>₺{item.total.toFixed(2)}</Text>
        </View>

        {item.status === 'completed' && (
          <View style={styles.completedActions}>
            {!item.rating && (
              <TouchableOpacity
                style={styles.rateButton}
                onPress={() => handleRateOrder(item.id)}
              >
                <Text style={styles.rateButtonText}>Değerlendir</Text>
              </TouchableOpacity>
            )}
            <TouchableOpacity
              style={styles.reorderButton}
              onPress={() => handleReorder(item)}
            >
              <Text style={styles.reorderButtonText}>Tekrar Sipariş</Text>
            </TouchableOpacity>
          </View>
        )}

        {item.status !== 'completed' && (
          <View style={styles.timeInfo}>
            <Ionicons name="time" size={16} color={Colors.gray[500]} />
            <Text style={styles.timeText}>
              {getRemainingTime(item) > 0 
                ? `Kalan süre: ${getRemainingTime(item)} dk`
                : 'Hazırlanma süresi doldu'
              }
            </Text>
          </View>
        )}
      </View>
    </Card>
  );

  const renderEmptyState = (type: 'current' | 'history') => (
    <View style={styles.emptyState}>
      <Ionicons 
        name={type === 'current' ? 'time-outline' : 'receipt-outline'} 
        size={64} 
        color={Colors.gray[300]} 
      />
      <Text style={styles.emptyTitle}>
        {type === 'current' ? 'Aktif siparişiniz yok' : 'Geçmiş sipariş bulunamadı'}
      </Text>
      <Text style={styles.emptySubtitle}>
        {type === 'current' 
          ? 'Yakındaki restoranları keşfedin ve sipariş verin'
          : 'Henüz tamamlanmış siparişiniz bulunmuyor'
        }
      </Text>
      {type === 'current' && (
        <Button
          title="Restoranları Gör"
          onPress={() => navigation.navigate('Restaurant' as never)}
          variant="outline"
          style={styles.emptyButton}
        />
      )}
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Siparişlerim</Text>
        <TouchableOpacity
          style={styles.profileButton}
          onPress={() => navigation.navigate('Profile' as never)}
        >
          <Ionicons name="person-circle" size={32} color={Colors.primary} />
        </TouchableOpacity>
      </View>

      {/* Tabs */}
      <View style={styles.tabs}>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'current' && styles.activeTab]}
          onPress={() => setActiveTab('current')}
        >
          <Text style={[
            styles.tabText,
            activeTab === 'current' && styles.activeTabText
          ]}>
            Aktif ({currentOrders.length})
          </Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          style={[styles.tab, activeTab === 'history' && styles.activeTab]}
          onPress={() => setActiveTab('history')}
        >
          <Text style={[
            styles.tabText,
            activeTab === 'history' && styles.activeTabText
          ]}>
            Geçmiş ({historyOrders.length})
          </Text>
        </TouchableOpacity>
      </View>

      {/* Content */}
      <View style={styles.content}>
        {activeTab === 'current' ? (
          currentOrders.length > 0 ? (
            <ScrollView showsVerticalScrollIndicator={false}>
              {/* Order Tracking Steps */}
              {currentOrders[0] && (
                <Card style={styles.trackingCard}>
                  <Text style={styles.trackingTitle}>Sipariş Durumu</Text>
                  {getOrderSteps(currentOrders[0]).map((step, index) => 
                    renderOrderStep(step, index)
                  )}
                </Card>
              )}

              {/* Current Orders */}
              <FlatList
                data={currentOrders}
                renderItem={renderOrder}
                keyExtractor={(item) => item.id}
                scrollEnabled={false}
                contentContainerStyle={styles.ordersList}
              />
            </ScrollView>
          ) : (
            renderEmptyState('current')
          )
        ) : (
          historyOrders.length > 0 ? (
            <FlatList
              data={historyOrders}
              renderItem={renderOrder}
              keyExtractor={(item) => item.id}
              showsVerticalScrollIndicator={false}
              contentContainerStyle={styles.ordersList}
            />
          ) : (
            renderEmptyState('history')
          )
        )}
      </View>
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
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: Colors.text.primary,
  },
  profileButton: {
    padding: 8,
  },
  tabs: {
    flexDirection: 'row',
    backgroundColor: Colors.white,
    marginHorizontal: 24,
    marginTop: 16,
    borderRadius: 12,
    padding: 4,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 12,
    borderRadius: 8,
  },
  activeTab: {
    backgroundColor: Colors.primary,
  },
  tabText: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.gray[600],
  },
  activeTabText: {
    color: Colors.white,
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 16,
  },
  trackingCard: {
    marginBottom: 16,
    padding: 20,
  },
  trackingTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.text.primary,
    marginBottom: 20,
  },
  stepContainer: {
    flexDirection: 'row',
    marginBottom: 20,
  },
  stepIndicator: {
    alignItems: 'center',
    marginRight: 16,
  },
  stepIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepLine: {
    width: 2,
    height: 40,
    marginTop: 8,
  },
  stepContent: {
    flex: 1,
    paddingTop: 8,
  },
  stepTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  stepDescription: {
    fontSize: 14,
    color: Colors.text.secondary,
    marginBottom: 4,
  },
  stepTime: {
    fontSize: 12,
    color: Colors.text.light,
  },
  ordersList: {
    paddingBottom: 20,
  },
  orderCard: {
    marginBottom: 16,
    padding: 16,
  },
  orderHeader: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  restaurantImage: {
    width: 60,
    height: 60,
    borderRadius: 12,
    backgroundColor: Colors.gray[200],
  },
  orderInfo: {
    flex: 1,
    marginLeft: 12,
    justifyContent: 'center',
  },
  restaurantName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.text.primary,
    marginBottom: 4,
  },
  orderId: {
    fontSize: 14,
    color: Colors.text.secondary,
    marginBottom: 4,
  },
  orderMeta: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  orderTime: {
    fontSize: 12,
    color: Colors.text.light,
  },
  tableInfo: {
    fontSize: 12,
    color: Colors.text.light,
    marginLeft: 4,
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    alignSelf: 'flex-start',
  },
  statusText: {
    fontSize: 12,
    color: Colors.white,
    fontWeight: '600',
  },
  orderItems: {
    marginBottom: 16,
  },
  orderItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  orderItemImage: {
    width: 50,
    height: 50,
    borderRadius: 8,
    backgroundColor: Colors.gray[200],
    marginRight: 12,
  },
  orderItemInfo: {
    flex: 1,
  },
  orderItemName: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.text.primary,
    marginBottom: 4,
  },
  orderItemQuantity: {
    fontSize: 12,
    color: Colors.text.secondary,
  },
  orderItemPrice: {
    fontSize: 14,
    fontWeight: 'bold',
    color: Colors.primary,
  },
  orderNotes: {
    backgroundColor: Colors.gray[50],
    padding: 12,
    borderRadius: 8,
    marginBottom: 16,
  },
  notesLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.text.secondary,
    marginBottom: 4,
  },
  notesText: {
    fontSize: 14,
    color: Colors.text.primary,
  },
  orderFooter: {
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    paddingTop: 16,
  },
  totalContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  totalLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.text.primary,
  },
  totalValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.primary,
  },
  completedActions: {
    flexDirection: 'row',
    gap: 12,
  },
  rateButton: {
    flex: 1,
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 8,
    backgroundColor: Colors.gray[100],
    alignItems: 'center',
  },
  rateButtonText: {
    fontSize: 14,
    color: Colors.primary,
    fontWeight: '600',
  },
  reorderButton: {
    flex: 1,
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 8,
    backgroundColor: Colors.primary,
    alignItems: 'center',
  },
  reorderButtonText: {
    fontSize: 14,
    color: Colors.white,
    fontWeight: '600',
  },
  timeInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
  },
  timeText: {
    fontSize: 14,
    color: Colors.gray[500],
    marginLeft: 6,
  },
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: Colors.text.primary,
    marginTop: 16,
    marginBottom: 8,
    textAlign: 'center',
  },
  emptySubtitle: {
    fontSize: 16,
    color: Colors.text.secondary,
    textAlign: 'center',
    marginBottom: 32,
  },
  emptyButton: {
    paddingHorizontal: 32,
  },
});

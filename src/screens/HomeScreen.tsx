import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  FlatList,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

import Card from '../components/Card';
import Button from '../components/Button';
import Loading from '../components/Loading';
import { NetworkErrorScreen } from '../components/ErrorBoundary';
import { Colors } from '../constants/Colors';

interface RecentOrder {
  id: string;
  restaurantName: string;
  items: string[];
  total: number;
  status: 'completed' | 'preparing' | 'ready';
  date: string;
  rating?: number;
}

interface QuickAction {
  id: string;
  title: string;
  icon: keyof typeof Ionicons.glyphMap;
  color: string;
  onPress: () => void;
}

export default function HomeScreen() {
  const navigation = useNavigation();
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [recentOrders] = useState<RecentOrder[]>([
    {
      id: '1',
      restaurantName: 'Kahve Dünyası',
      items: ['Latte', 'Croissant'],
      total: 45.50,
      status: 'completed',
      date: '2024-01-15',
      rating: 5,
    },
    {
      id: '2',
      restaurantName: 'Burger Palace',
      items: ['Cheeseburger', 'Patates'],
      total: 89.90,
      status: 'preparing',
      date: '2024-01-14',
    },
    {
      id: '3',
      restaurantName: 'Pizza Corner',
      items: ['Margherita Pizza', 'Kola'],
      total: 125.00,
      status: 'ready',
      date: '2024-01-13',
      rating: 4,
    },
  ]);

  const quickActions: QuickAction[] = [
    {
      id: '1',
      title: 'Yakındaki Restoranlar',
      icon: 'location',
      color: Colors.primary,
      onPress: () => navigation.navigate('Restaurant' as never),
    },
    {
      id: '2',
      title: 'Siparişlerim',
      icon: 'receipt',
      color: Colors.secondary,
      onPress: () => navigation.navigate('OrderTrack' as never),
    },
    {
      id: '3',
      title: 'Favorilerim',
      icon: 'heart',
      color: Colors.warning,
      onPress: () => {},
    },
    {
      id: '4',
      title: 'Kampanyalar',
      icon: 'gift',
      color: Colors.info,
      onPress: () => {},
    },
  ];

  // Simulate loading data
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  const handleRetry = () => {
    setHasError(false);
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
    }, 2000);
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'completed': return 'Tamamlandı';
      case 'preparing': return 'Hazırlanıyor';
      case 'ready': return 'Hazır';
      default: return 'Bilinmiyor';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return Colors.secondary;
      case 'preparing': return Colors.warning;
      case 'ready': return Colors.info;
      default: return Colors.gray[400];
    }
  };

  const renderRecentOrder = ({ item }: { item: RecentOrder }) => (
    <Card style={styles.orderCard} onPress={() => navigation.navigate('OrderTrack' as never)}>
      <View style={styles.orderHeader}>
        <View>
          <Text style={styles.restaurantName}>{item.restaurantName}</Text>
          <Text style={styles.orderItems}>{item.items.join(', ')}</Text>
        </View>
        <View style={[styles.statusBadge, { backgroundColor: getStatusColor(item.status) }]}>
          <Text style={styles.statusText}>{getStatusText(item.status)}</Text>
        </View>
      </View>
      
      <View style={styles.orderFooter}>
        <Text style={styles.orderDate}>{item.date}</Text>
        <Text style={styles.orderTotal}>₺{item.total.toFixed(2)}</Text>
      </View>

      {item.rating && (
        <View style={styles.ratingContainer}>
          <View style={styles.stars}>
            {[1, 2, 3, 4, 5].map((star) => (
              <View key={`star-${star}`}>
                <Ionicons
                  name={star <= item.rating! ? 'star' : 'star-outline'}
                  size={16}
                  color={Colors.warning}
                />
              </View>
            ))}
          </View>
          <TouchableOpacity style={styles.rateButton}>
            <Text style={styles.rateButtonText}>Değerlendir</Text>
          </TouchableOpacity>
        </View>
      )}
    </Card>
  );


  if (hasError) {
    return (
      <SafeAreaView style={styles.container}>
        <NetworkErrorScreen onRetry={handleRetry} />
      </SafeAreaView>
    );
  }

  if (isLoading) {
    return (
      <SafeAreaView style={styles.container}>
        <Loading message="Veriler yükleniyor..." />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Merhaba!</Text>
            <Text style={styles.userName}>Hoş geldiniz</Text>
          </View>
          <TouchableOpacity
            style={styles.profileButton}
            onPress={() => navigation.navigate('Profile' as never)}
          >
            <Ionicons name="person-circle" size={40} color={Colors.primary} />
          </TouchableOpacity>
        </View>

        {/* Quick Actions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Hızlı İşlemler</Text>
          
          {/* Row 1 */}
          <View style={styles.gridRow}>
            <TouchableOpacity
              style={[styles.quickActionCard, { borderLeftColor: quickActions[0].color }]}
              onPress={quickActions[0].onPress}
            >
              <View style={[styles.quickActionIcon, { backgroundColor: quickActions[0].color }]}>
                <Ionicons name={quickActions[0].icon} size={24} color={Colors.white} />
              </View>
              <Text style={styles.quickActionTitle}>{quickActions[0].title}</Text>
            </TouchableOpacity>
            
            <TouchableOpacity
              style={[styles.quickActionCard, { borderLeftColor: quickActions[1].color }]}
              onPress={quickActions[1].onPress}
            >
              <View style={[styles.quickActionIcon, { backgroundColor: quickActions[1].color }]}>
                <Ionicons name={quickActions[1].icon} size={24} color={Colors.white} />
              </View>
              <Text style={styles.quickActionTitle}>{quickActions[1].title}</Text>
            </TouchableOpacity>
          </View>

          {/* Row 2 */}
          <View style={styles.gridRow}>
            <TouchableOpacity
              style={[styles.quickActionCard, { borderLeftColor: quickActions[2].color }]}
              onPress={quickActions[2].onPress}
            >
              <View style={[styles.quickActionIcon, { backgroundColor: quickActions[2].color }]}>
                <Ionicons name={quickActions[2].icon} size={24} color={Colors.white} />
              </View>
              <Text style={styles.quickActionTitle}>{quickActions[2].title}</Text>
            </TouchableOpacity>
            
            <TouchableOpacity
              style={[styles.quickActionCard, { borderLeftColor: quickActions[3].color }]}
              onPress={quickActions[3].onPress}
            >
              <View style={[styles.quickActionIcon, { backgroundColor: quickActions[3].color }]}>
                <Ionicons name={quickActions[3].icon} size={24} color={Colors.white} />
              </View>
              <Text style={styles.quickActionTitle}>{quickActions[3].title}</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Recent Orders */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Son Siparişleriniz</Text>
            <TouchableOpacity onPress={() => navigation.navigate('OrderTrack' as never)}>
              <Text style={styles.seeAllText}>Tümünü Gör</Text>
            </TouchableOpacity>
          </View>
          
          {recentOrders.length > 0 ? (
            <FlatList
              data={recentOrders}
              renderItem={renderRecentOrder}
              keyExtractor={(item) => item.id}
              scrollEnabled={false}
            />
          ) : (
            <Card style={styles.emptyCard}>
              <View style={styles.emptyContent}>
                <Ionicons name="receipt-outline" size={48} color={Colors.gray[400]} />
                <Text style={styles.emptyText}>Henüz siparişiniz yok</Text>
                <Text style={styles.emptySubtext}>Yakındaki restoranları keşfedin!</Text>
                <Button
                  title="Restoranları Gör"
                  onPress={() => navigation.navigate('Restaurant' as never)}
                  variant="outline"
                  style={styles.emptyButton}
                />
              </View>
            </Card>
          )}
        </View>

        {/* Bottom Navigation Hint */}
        <View style={styles.bottomHint}>
          <Text style={styles.bottomHintText}>
            📍 Harita için sol alttaki butonu kullanın
          </Text>
        </View>
      </ScrollView>

      {/* Bottom Navigation */}
      <View style={styles.bottomNavigation}>
        <TouchableOpacity
          style={[styles.navButton, styles.activeNavButton]}
          onPress={() => navigation.navigate('Home' as never)}
        >
          <Ionicons name="home" size={24} color={Colors.primary} />
          <Text style={[styles.navText, styles.activeNavText]}>Ana Sayfa</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.navButton}
          onPress={() => navigation.navigate('Restaurant' as never)}
        >
          <Ionicons name="location" size={24} color={Colors.gray[400]} />
          <Text style={styles.navText}>Harita</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.navButton}
          onPress={() => navigation.navigate('OrderTrack' as never)}
        >
          <Ionicons name="receipt" size={24} color={Colors.gray[400]} />
          <Text style={styles.navText}>Siparişler</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.navButton}
          onPress={() => navigation.navigate('Profile' as never)}
        >
          <Ionicons name="person" size={24} color={Colors.gray[400]} />
          <Text style={styles.navText}>Profil</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scrollView: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 20,
  },
  greeting: {
    fontSize: 24,
    fontWeight: 'bold',
    color: Colors.text.primary,
  },
  userName: {
    fontSize: 16,
    color: Colors.text.secondary,
    marginTop: 4,
  },
  profileButton: {
    padding: 8,
  },
  section: {
    paddingHorizontal: 24,
    marginBottom: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: Colors.text.primary,
  },
  seeAllText: {
    fontSize: 14,
    color: Colors.primary,
    fontWeight: '600',
  },
  gridRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  quickActionCard: {
    flex: 1,
    backgroundColor: Colors.white,
    padding: 16,
    borderRadius: 12,
    marginHorizontal: 6,
    borderLeftWidth: 4,
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
    alignItems: 'center',
    minHeight: 110,
    justifyContent: 'center',
  },
  quickActionIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  quickActionTitle: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.text.primary,
    textAlign: 'center',
    lineHeight: 16,
  },
  orderCard: {
    marginBottom: 12,
  },
  orderHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  restaurantName: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.text.primary,
    marginBottom: 4,
  },
  orderItems: {
    fontSize: 14,
    color: Colors.text.secondary,
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusText: {
    fontSize: 12,
    color: Colors.white,
    fontWeight: '600',
  },
  orderFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  orderDate: {
    fontSize: 12,
    color: Colors.text.light,
  },
  orderTotal: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.text.primary,
  },
  ratingContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  stars: {
    flexDirection: 'row',
  },
  rateButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    backgroundColor: Colors.gray[100],
  },
  rateButtonText: {
    fontSize: 12,
    color: Colors.primary,
    fontWeight: '600',
  },
  emptyCard: {
    alignItems: 'center',
    paddingVertical: 40,
  },
  emptyContent: {
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 18,
    fontWeight: '600',
    color: Colors.text.primary,
    marginTop: 16,
    marginBottom: 8,
  },
  emptySubtext: {
    fontSize: 14,
    color: Colors.text.secondary,
    textAlign: 'center',
    marginBottom: 20,
  },
  emptyButton: {
    paddingHorizontal: 24,
  },
  bottomHint: {
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingBottom: 20,
  },
  bottomHintText: {
    fontSize: 14,
    color: Colors.text.secondary,
    textAlign: 'center',
  },
  bottomNavigation: {
    flexDirection: 'row',
    backgroundColor: Colors.white,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    paddingTop: 8,
    paddingBottom: 20,
    paddingHorizontal: 16,
  },
  navButton: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 8,
  },
  activeNavButton: {
    // Active state styling
  },
  navText: {
    fontSize: 12,
    color: Colors.gray[400],
    marginTop: 4,
  },
  activeNavText: {
    color: Colors.primary,
    fontWeight: '600',
  },
});

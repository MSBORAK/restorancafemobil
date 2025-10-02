import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  FlatList,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

import Card from '../components/Card';
import { Colors } from '../constants/Colors';

interface Restaurant {
  id: string;
  name: string;
  image: string;
  rating: number;
  distance: string;
  isOpen: boolean;
  averagePrice: string;
  category: string;
  availableTables: number;
  totalTables: number;
  address: string;
}

export default function RestaurantScreen() {
  const navigation = useNavigation();
  const [searchText, setSearchText] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [viewMode, setViewMode] = useState<'list' | 'map'>('list');

  const [restaurants] = useState<Restaurant[]>([
    {
      id: '1',
      name: 'Kahve Dünyası',
      image: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=400',
      rating: 4.5,
      distance: '0.5 km',
      isOpen: true,
      averagePrice: '₺₺',
      category: 'Kahve',
      availableTables: 8,
      totalTables: 12,
      address: 'Kadıköy, İstanbul',
    },
    {
      id: '2',
      name: 'Burger Palace',
      image: 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=400',
      rating: 4.2,
      distance: '1.2 km',
      isOpen: true,
      averagePrice: '₺₺₺',
      category: 'Fast Food',
      availableTables: 3,
      totalTables: 15,
      address: 'Beşiktaş, İstanbul',
    },
    {
      id: '3',
      name: 'Pizza Corner',
      image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400',
      rating: 4.7,
      distance: '0.8 km',
      isOpen: false,
      averagePrice: '₺₺',
      category: 'İtalyan',
      availableTables: 0,
      totalTables: 20,
      address: 'Şişli, İstanbul',
    },
    {
      id: '4',
      name: 'Sushi Master',
      image: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=400',
      rating: 4.8,
      distance: '2.1 km',
      isOpen: true,
      averagePrice: '₺₺₺₺',
      category: 'Japon',
      availableTables: 5,
      totalTables: 10,
      address: 'Beyoğlu, İstanbul',
    },
    {
      id: '5',
      name: 'Türk Mutfağı',
      image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=400',
      rating: 4.3,
      distance: '1.5 km',
      isOpen: true,
      averagePrice: '₺₺',
      category: 'Türk',
      availableTables: 12,
      totalTables: 18,
      address: 'Fatih, İstanbul',
    },
  ]);

  const categories = [
    { id: 'all', name: 'Tümü' },
    { id: 'Kahve', name: 'Kahve' },
    { id: 'Fast Food', name: 'Fast Food' },
    { id: 'İtalyan', name: 'İtalyan' },
    { id: 'Japon', name: 'Japon' },
    { id: 'Türk', name: 'Türk' },
  ];

  const filteredRestaurants = restaurants.filter(restaurant => {
    const matchesSearch = restaurant.name.toLowerCase().includes(searchText.toLowerCase()) ||
                         restaurant.category.toLowerCase().includes(searchText.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || restaurant.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const getTableStatusColor = (available: number, total: number) => {
    const ratio = available / total;
    if (ratio === 0) return Colors.warning;
    if (ratio < 0.3) return Colors.warning;
    if (ratio < 0.7) return Colors.info;
    return Colors.secondary;
  };

  const getTableStatusText = (available: number, total: number) => {
    if (available === 0) return 'Dolu';
    if (available < 3) return 'Az Boş';
    return 'Müsait';
  };

  const renderRestaurant = ({ item }: { item: Restaurant }) => (
    <Card style={styles.restaurantCard} onPress={() => navigation.navigate('TableSelect' as never, { restaurant: item })}>
      <Image source={{ uri: item.image }} style={styles.restaurantImage} />
      
      <View style={styles.restaurantInfo}>
        <View style={styles.restaurantHeader}>
          <Text style={styles.restaurantName}>{item.name}</Text>
          <View style={styles.ratingContainer}>
            <Ionicons name="star" size={16} color={Colors.warning} />
            <Text style={styles.ratingText}>{item.rating}</Text>
          </View>
        </View>

        <View style={styles.restaurantDetails}>
          <View style={styles.detailRow}>
            <Ionicons name="location" size={16} color={Colors.gray[400]} />
            <Text style={styles.detailText}>{item.distance}</Text>
            <Ionicons name="time" size={16} color={Colors.gray[400]} />
            <Text style={styles.detailText}>{item.averagePrice}</Text>
          </View>
          
          <View style={styles.detailRow}>
            <View style={[styles.statusBadge, { backgroundColor: item.isOpen ? Colors.secondary : Colors.warning }]}>
              <Text style={styles.statusText}>{item.isOpen ? 'Açık' : 'Kapalı'}</Text>
            </View>
            <View style={[styles.tableBadge, { backgroundColor: getTableStatusColor(item.availableTables, item.totalTables) }]}>
              <Text style={styles.tableText}>
                {getTableStatusText(item.availableTables, item.totalTables)} ({item.availableTables}/{item.totalTables})
              </Text>
            </View>
          </View>

          <Text style={styles.address}>{item.address}</Text>
        </View>
      </View>
    </Card>
  );

  const renderCategory = ({ item }: { item: { id: string; name: string } }) => (
    <TouchableOpacity
      style={[
        styles.categoryButton,
        selectedCategory === item.id && styles.selectedCategoryButton
      ]}
      onPress={() => setSelectedCategory(item.id)}
    >
      <Text style={[
        styles.categoryText,
        selectedCategory === item.id && styles.selectedCategoryText
      ]}>
        {item.name}
      </Text>
    </TouchableOpacity>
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
        
        <Text style={styles.headerTitle}>Yakındaki Restoranlar</Text>
        
        <TouchableOpacity
          style={styles.viewModeButton}
          onPress={() => setViewMode(viewMode === 'list' ? 'map' : 'list')}
        >
          <Ionicons 
            name={viewMode === 'list' ? 'map' : 'list'} 
            size={24} 
            color={Colors.primary} 
          />
        </TouchableOpacity>
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <View style={styles.searchBar}>
          <Ionicons name="search" size={20} color={Colors.gray[400]} />
          <TextInput
            style={styles.searchInput}
            placeholder="Restoran ara..."
            value={searchText}
            onChangeText={setSearchText}
            placeholderTextColor={Colors.gray[400]}
          />
          {searchText.length > 0 && (
            <TouchableOpacity onPress={() => setSearchText('')}>
              <Ionicons name="close-circle" size={20} color={Colors.gray[400]} />
            </TouchableOpacity>
          )}
        </View>
      </View>

      {/* Categories */}
      <View style={styles.categoriesContainer}>
        <FlatList
          data={categories}
          renderItem={renderCategory}
          keyExtractor={(item) => item.id}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoriesList}
        />
      </View>

      {/* Restaurant List */}
      <View style={styles.content}>
        <View style={styles.resultsHeader}>
          <Text style={styles.resultsText}>
            {filteredRestaurants.length} restoran bulundu
          </Text>
          <TouchableOpacity style={styles.filterButton}>
            <Ionicons name="filter" size={20} color={Colors.primary} />
            <Text style={styles.filterText}>Filtrele</Text>
          </TouchableOpacity>
        </View>

        {viewMode === 'list' ? (
          <FlatList
            data={filteredRestaurants}
            renderItem={renderRestaurant}
            keyExtractor={(item) => item.id}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.restaurantList}
          />
        ) : (
          <View style={styles.mapPlaceholder}>
            <Ionicons name="map" size={64} color={Colors.gray[300]} />
            <Text style={styles.mapPlaceholderText}>Harita görünümü yakında gelecek</Text>
            <TouchableOpacity
              style={styles.switchToListButton}
              onPress={() => setViewMode('list')}
            >
              <Text style={styles.switchToListText}>Liste Görünümüne Geç</Text>
            </TouchableOpacity>
          </View>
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
    flex: 1,
    fontSize: 20,
    fontWeight: 'bold',
    color: Colors.text.primary,
  },
  viewModeButton: {
    padding: 8,
  },
  searchContainer: {
    paddingHorizontal: 24,
    paddingVertical: 16,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  searchInput: {
    flex: 1,
    marginLeft: 12,
    fontSize: 16,
    color: Colors.text.primary,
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
  resultsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  resultsText: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.text.primary,
  },
  filterButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    backgroundColor: Colors.gray[100],
  },
  filterText: {
    fontSize: 14,
    color: Colors.primary,
    fontWeight: '600',
    marginLeft: 4,
  },
  restaurantList: {
    paddingBottom: 20,
  },
  restaurantCard: {
    marginBottom: 16,
    overflow: 'hidden',
  },
  restaurantImage: {
    width: '100%',
    height: 200,
    backgroundColor: Colors.gray[200],
  },
  restaurantInfo: {
    padding: 16,
  },
  restaurantHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  restaurantName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.text.primary,
    flex: 1,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ratingText: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.text.primary,
    marginLeft: 4,
  },
  restaurantDetails: {
    gap: 8,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  detailText: {
    fontSize: 14,
    color: Colors.text.secondary,
    marginRight: 16,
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
  tableBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  tableText: {
    fontSize: 12,
    color: Colors.white,
    fontWeight: '600',
  },
  address: {
    fontSize: 14,
    color: Colors.text.secondary,
    marginTop: 4,
  },
  mapPlaceholder: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.gray[50],
    borderRadius: 16,
    marginTop: 20,
  },
  mapPlaceholderText: {
    fontSize: 16,
    color: Colors.gray[500],
    marginTop: 16,
    marginBottom: 24,
  },
  switchToListButton: {
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 12,
    backgroundColor: Colors.primary,
  },
  switchToListText: {
    fontSize: 16,
    color: Colors.white,
    fontWeight: '600',
  },
});

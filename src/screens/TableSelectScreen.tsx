import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation, useRoute } from '@react-navigation/native';

import Button from '../components/Button';
import Card from '../components/Card';
import { Colors } from '../constants/Colors';

interface Table {
  id: string;
  number: number;
  capacity: number;
  isAvailable: boolean;
  position: { x: number; y: number };
  type: 'indoor' | 'outdoor' | 'window';
}

interface Restaurant {
  id: string;
  name: string;
  image: string;
  rating: number;
  availableTables: number;
  totalTables: number;
}

export default function TableSelectScreen() {
  const navigation = useNavigation();
  const route = useRoute();
  const restaurant = route.params?.restaurant as Restaurant || {
    id: '1',
    name: 'Kahve Dünyası',
    image: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=400',
    rating: 4.5,
    availableTables: 8,
    totalTables: 12,
  };

  const [selectedTable, setSelectedTable] = useState<Table | null>(null);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [selectedTime, setSelectedTime] = useState('19:00');
  const [guestCount, setGuestCount] = useState(2);

  // Simulated table data - in real app this would come from API
  const [tables] = useState<Table[]>([
    // Perfect 3x4 Grid Layout
    // Row 1
    { id: '1', number: 1, capacity: 2, isAvailable: true, position: { x: 40, y: 80 }, type: 'window' },
    { id: '2', number: 2, capacity: 4, isAvailable: false, position: { x: 130, y: 80 }, type: 'indoor' },
    { id: '3', number: 3, capacity: 2, isAvailable: true, position: { x: 220, y: 80 }, type: 'indoor' },
    
    // Row 2
    { id: '4', number: 4, capacity: 6, isAvailable: false, position: { x: 40, y: 160 }, type: 'outdoor' },
    { id: '5', number: 5, capacity: 2, isAvailable: true, position: { x: 130, y: 160 }, type: 'window' },
    { id: '6', number: 6, capacity: 4, isAvailable: true, position: { x: 220, y: 160 }, type: 'indoor' },
    
    // Row 3
    { id: '7', number: 7, capacity: 2, isAvailable: false, position: { x: 40, y: 240 }, type: 'outdoor' },
    { id: '8', number: 8, capacity: 4, isAvailable: true, position: { x: 130, y: 240 }, type: 'window' },
    { id: '9', number: 9, capacity: 6, isAvailable: true, position: { x: 220, y: 240 }, type: 'indoor' },
    
    // Row 4
    { id: '10', number: 10, capacity: 2, isAvailable: false, position: { x: 40, y: 320 }, type: 'outdoor' },
    { id: '11', number: 11, capacity: 4, isAvailable: true, position: { x: 130, y: 320 }, type: 'window' },
    { id: '12', number: 12, capacity: 8, isAvailable: false, position: { x: 220, y: 320 }, type: 'indoor' },
  ]);

  const timeSlots = ['18:00', '18:30', '19:00', '19:30', '20:00', '20:30', '21:00', '21:30'];

  // Filter tables based on guest count
  const filteredTables = tables.filter(table => table.capacity >= guestCount);

  const getTableColor = (table: Table) => {
    if (!table.isAvailable) return Colors.warning;
    if (selectedTable?.id === table.id) return Colors.primary;
    return Colors.secondary;
  };

  const getTableIcon = (table: Table) => {
    if (!table.isAvailable) return 'close';
    if (selectedTable?.id === table.id) return 'checkmark';
    return 'person';
  };

  const handleTableSelect = (table: Table) => {
    if (!table.isAvailable) {
      Alert.alert('Masa Dolu', 'Bu masa şu anda kullanımda. Lütfen başka bir masa seçin.');
      return;
    }
    if (table.capacity < guestCount) {
      Alert.alert('Masa Küçük', `Bu masa sadece ${table.capacity} kişi alabilir. ${guestCount} kişi için uygun değil.`);
      return;
    }
    setSelectedTable(table);
  };

  const handleReservation = () => {
    if (!selectedTable) {
      Alert.alert('Masa Seçimi', 'Lütfen bir masa seçin.');
      return;
    }

    Alert.alert(
      'Rezervasyon Onayı',
      `${restaurant.name} - Masa ${selectedTable.number} için rezervasyon yapmak istediğinizden emin misiniz?`,
      [
        { text: 'İptal', style: 'cancel' },
        {
          text: 'Onayla',
          onPress: () => {
            // Simulate reservation
            Alert.alert('Başarılı', 'Rezervasyonunuz yapıldı! Menüye yönlendiriliyorsunuz...', [
              {
                text: 'Tamam',
                onPress: () => navigation.navigate('Menu' as never, { 
                  restaurant, 
                  selectedTable,
                  reservationTime: selectedTime,
                  reservationDate: selectedDate.toISOString().split('T')[0]
                }),
              },
            ]);
          },
        },
      ]
    );
  };

  const renderTable = (table: Table) => (
    <TouchableOpacity
      key={table.id}
      style={[
        styles.table,
        {
          left: table.position.x,
          top: table.position.y,
          backgroundColor: getTableColor(table),
        },
      ]}
      onPress={() => handleTableSelect(table)}
      disabled={!table.isAvailable}
    >
      <Ionicons
        name={getTableIcon(table) as keyof typeof Ionicons.glyphMap}
        size={20}
        color={Colors.white}
      />
      <Text style={styles.tableNumber}>{table.number}</Text>
      <Text style={styles.tableCapacity}>{table.capacity}</Text>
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
        
        <Text style={styles.headerTitle}>Masa Seçimi</Text>
        
        <TouchableOpacity style={styles.helpButton}>
          <Ionicons name="help-circle-outline" size={24} color={Colors.primary} />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Restaurant Info */}
        <Card style={styles.restaurantCard}>
          <Image source={{ uri: restaurant.image }} style={styles.restaurantImage} />
          <View style={styles.restaurantInfo}>
            <Text style={styles.restaurantName}>{restaurant.name}</Text>
            <View style={styles.restaurantRating}>
              <Ionicons name="star" size={16} color={Colors.warning} />
              <Text style={styles.ratingText}>{restaurant.rating}</Text>
              <Text style={styles.availableText}>
                {restaurant.availableTables}/{restaurant.totalTables} masa müsait
              </Text>
            </View>
          </View>
        </Card>

        {/* Date & Time Selection */}
        <Card style={styles.selectionCard}>
          <Text style={styles.sectionTitle}>Tarih ve Saat Seçimi</Text>
          
          <View style={styles.dateTimeContainer}>
            <View style={styles.dateContainer}>
              <Text style={styles.label}>Tarih</Text>
              <TouchableOpacity style={styles.dateButton}>
                <Ionicons name="calendar" size={20} color={Colors.primary} />
                <Text style={styles.dateText}>
                  {selectedDate.toLocaleDateString('tr-TR', { 
                    day: '2-digit', 
                    month: '2-digit', 
                    year: 'numeric' 
                  })}
                </Text>
              </TouchableOpacity>
            </View>

            <View style={styles.timeContainer}>
              <Text style={styles.label}>Saat</Text>
              <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.timeScrollView}>
                {timeSlots.map((time) => (
                  <TouchableOpacity
                    key={time}
                    style={[
                      styles.timeButton,
                      selectedTime === time && styles.selectedTimeButton,
                    ]}
                    onPress={() => setSelectedTime(time)}
                  >
                    <Text style={[
                      styles.timeText,
                      selectedTime === time && styles.selectedTimeText,
                    ]}>
                      {time}
                    </Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>
            </View>
          </View>
        </Card>

        {/* Guest Count Selection */}
        <Card style={styles.selectionCard}>
          <Text style={styles.sectionTitle}>Kaç Kişi?</Text>
          
          <View style={styles.guestCountContainer}>
            <TouchableOpacity
              style={styles.guestCountButton}
              onPress={() => setGuestCount(Math.max(1, guestCount - 1))}
            >
              <Ionicons name="remove" size={24} color={Colors.primary} />
            </TouchableOpacity>
            
            <View style={styles.guestCountDisplay}>
              <Text style={styles.guestCountNumber}>{guestCount}</Text>
              <Text style={styles.guestCountLabel}>kişi</Text>
            </View>
            
            <TouchableOpacity
              style={styles.guestCountButton}
              onPress={() => setGuestCount(Math.min(12, guestCount + 1))}
            >
              <Ionicons name="add" size={24} color={Colors.primary} />
            </TouchableOpacity>
          </View>
          
          <Text style={styles.guestCountHint}>
            Bu sayıya uygun masalar filtrelenecek
          </Text>
        </Card>

        {/* Table Layout */}
        <Card style={styles.tableLayoutCard}>
          <View style={styles.tableLayoutHeader}>
            <Text style={styles.sectionTitle}>Masa Planı</Text>
            <View style={styles.legend}>
              <View style={styles.legendItem}>
                <View style={[styles.legendDot, { backgroundColor: Colors.secondary }]} />
                <Text style={styles.legendText}>Müsait</Text>
              </View>
              <View style={styles.legendItem}>
                <View style={[styles.legendDot, { backgroundColor: Colors.warning }]} />
                <Text style={styles.legendText}>Dolu</Text>
              </View>
              <View style={styles.legendItem}>
                <View style={[styles.legendDot, { backgroundColor: Colors.primary }]} />
                <Text style={styles.legendText}>Seçili</Text>
              </View>
            </View>
          </View>

          <View style={styles.tableLayout}>
            {/* Restaurant Layout Background */}
            <View style={styles.restaurantLayout}>
              {/* Kitchen/Bar area */}
              <View style={styles.kitchenArea}>
                <Text style={styles.kitchenText}>Mutfak</Text>
              </View>
              
              {/* Tables */}
              {filteredTables.map(renderTable)}
            </View>
          </View>
        </Card>

        {/* Selected Table Info */}
        {selectedTable && (
          <Card style={styles.selectedTableCard}>
            <Text style={styles.sectionTitle}>Seçilen Masa</Text>
            <View style={styles.selectedTableInfo}>
              <View style={styles.tableDetails}>
                <Text style={styles.tableNumberText}>Masa {selectedTable.number}</Text>
                <Text style={styles.tableCapacityText}>
                  {selectedTable.capacity} kişilik
                </Text>
                <Text style={styles.tableTypeText}>
                  {selectedTable.type === 'window' ? 'Pencere Kenarı' :
                   selectedTable.type === 'outdoor' ? 'Bahçe' : 'İç Mekan'}
                </Text>
              </View>
              <View style={styles.tableIconContainer}>
                <Ionicons name="checkmark-circle" size={32} color={Colors.secondary} />
              </View>
            </View>
          </Card>
        )}

        {/* Bottom Spacing */}
        <View style={styles.bottomSpacing} />
      </ScrollView>

      {/* Bottom Action */}
      <View style={styles.bottomAction}>
        <Button
          title={selectedTable ? 'Rezervasyon Yap' : 'Masa Seçin'}
          onPress={handleReservation}
          variant="gradient"
          size="large"
          disabled={!selectedTable}
        />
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
  helpButton: {
    padding: 8,
  },
  scrollView: {
    flex: 1,
    paddingHorizontal: 24,
  },
  restaurantCard: {
    marginTop: 16,
    marginBottom: 16,
    flexDirection: 'row',
    padding: 16,
  },
  restaurantImage: {
    width: 80,
    height: 80,
    borderRadius: 12,
    backgroundColor: Colors.gray[200],
  },
  restaurantInfo: {
    flex: 1,
    marginLeft: 16,
    justifyContent: 'center',
  },
  restaurantName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.text.primary,
    marginBottom: 8,
  },
  restaurantRating: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ratingText: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.text.primary,
    marginLeft: 4,
  },
  availableText: {
    fontSize: 12,
    color: Colors.text.secondary,
    marginLeft: 16,
  },
  selectionCard: {
    marginBottom: 16,
    padding: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.text.primary,
    marginBottom: 16,
  },
  dateTimeContainer: {
    gap: 16,
  },
  dateContainer: {
    gap: 8,
  },
  timeContainer: {
    gap: 8,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.text.primary,
  },
  dateButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 12,
    backgroundColor: Colors.gray[100],
    borderWidth: 1,
    borderColor: Colors.border,
  },
  dateText: {
    fontSize: 16,
    color: Colors.text.primary,
    marginLeft: 8,
  },
  timeScrollView: {
    flexDirection: 'row',
  },
  timeButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
    backgroundColor: Colors.gray[100],
    borderWidth: 1,
    borderColor: Colors.border,
    marginRight: 8,
  },
  selectedTimeButton: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  timeText: {
    fontSize: 14,
    color: Colors.text.primary,
    fontWeight: '600',
  },
  selectedTimeText: {
    color: Colors.white,
  },
  tableLayoutCard: {
    marginBottom: 16,
    padding: 16,
  },
  tableLayoutHeader: {
    marginBottom: 16,
  },
  legend: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 12,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  legendDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 6,
  },
  legendText: {
    fontSize: 12,
    color: Colors.text.secondary,
  },
  tableLayout: {
    alignItems: 'center',
  },
  restaurantLayout: {
    width: 300,
    height: 600,
    backgroundColor: Colors.gray[50],
    borderRadius: 16,
    borderWidth: 2,
    borderColor: Colors.border,
    position: 'relative',
  },
  kitchenArea: {
    position: 'absolute',
    top: 20,
    left: 20,
    right: 20,
    height: 60,
    backgroundColor: Colors.gray[200],
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  kitchenText: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.text.secondary,
  },
  table: {
    position: 'absolute',
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: Colors.white,
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
  tableNumber: {
    fontSize: 12,
    fontWeight: 'bold',
    color: Colors.white,
  },
  tableCapacity: {
    fontSize: 10,
    color: Colors.white,
  },
  selectedTableCard: {
    marginBottom: 16,
    padding: 16,
    backgroundColor: Colors.primary + '10',
    borderColor: Colors.primary,
  },
  selectedTableInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  tableDetails: {
    flex: 1,
  },
  tableNumberText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.text.primary,
    marginBottom: 4,
  },
  tableCapacityText: {
    fontSize: 14,
    color: Colors.text.secondary,
    marginBottom: 4,
  },
  tableTypeText: {
    fontSize: 12,
    color: Colors.primary,
    fontWeight: '600',
  },
  tableIconContainer: {
    alignItems: 'center',
    justifyContent: 'center',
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
  guestCountContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 20,
  },
  guestCountButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: Colors.gray[100],
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: Colors.primary,
  },
  guestCountDisplay: {
    alignItems: 'center',
    marginHorizontal: 32,
  },
  guestCountNumber: {
    fontSize: 32,
    fontWeight: 'bold',
    color: Colors.primary,
  },
  guestCountLabel: {
    fontSize: 16,
    color: Colors.text.secondary,
    marginTop: 4,
  },
  guestCountHint: {
    fontSize: 14,
    color: Colors.text.light,
    textAlign: 'center',
    fontStyle: 'italic',
  },
});

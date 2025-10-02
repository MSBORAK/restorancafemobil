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
  Switch,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

import Card from '../components/Card';
import Button from '../components/Button';
import Input from '../components/Input';
import { Colors } from '../constants/Colors';

interface ProfileMenuItem {
  id: string;
  title: string;
  subtitle?: string;
  icon: keyof typeof Ionicons.glyphMap;
  onPress: () => void;
  showChevron?: boolean;
  rightComponent?: React.ReactNode;
}

interface PaymentMethod {
  id: string;
  type: 'card' | 'digital';
  name: string;
  lastFour?: string;
  expiryDate?: string;
  icon: keyof typeof Ionicons.glyphMap;
  isDefault: boolean;
}

export default function ProfileScreen() {
  const navigation = useNavigation();
  const [showEditModal, setShowEditModal] = useState(false);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [locationEnabled, setLocationEnabled] = useState(true);

  const [userInfo, setUserInfo] = useState({
    name: 'Ahmet Yılmaz',
    email: 'ahmet@example.com',
    phone: '+90 555 123 45 67',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400',
  });

  const [paymentMethods] = useState<PaymentMethod[]>([
    {
      id: '1',
      type: 'card',
      name: 'Visa',
      lastFour: '1234',
      expiryDate: '12/25',
      icon: 'card',
      isDefault: true,
    },
    {
      id: '2',
      type: 'digital',
      name: 'Apple Pay',
      icon: 'logo-apple',
      isDefault: false,
    },
  ]);

  const profileMenuItems: ProfileMenuItem[] = [
    {
      id: '1',
      title: 'Geçmiş Siparişler',
      subtitle: 'Son 30 siparişinizi görüntüleyin',
      icon: 'receipt',
      onPress: () => navigation.navigate('OrderTrack' as never),
      showChevron: true,
    },
    {
      id: '2',
      title: 'Favori Restoranlar',
      subtitle: 'Beğendiğiniz restoranlar',
      icon: 'heart',
      onPress: () => Alert.alert('Favoriler', 'Favori restoranlar özelliği yakında gelecek!'),
      showChevron: true,
    },
    {
      id: '3',
      title: 'Ödeme Yöntemleri',
      subtitle: `${paymentMethods.length} kayıtlı kart`,
      icon: 'card',
      onPress: () => setShowPaymentModal(true),
      showChevron: true,
    },
    {
      id: '4',
      title: 'Adreslerim',
      subtitle: 'Kayıtlı adreslerinizi yönetin',
      icon: 'location',
      onPress: () => Alert.alert('Adresler', 'Adres yönetimi özelliği yakında gelecek!'),
      showChevron: true,
    },
    {
      id: '5',
      title: 'Kampanyalar',
      subtitle: 'Aktif kampanya ve indirimler',
      icon: 'gift',
      onPress: () => Alert.alert('Kampanyalar', 'Kampanyalar özelliği yakında gelecek!'),
      showChevron: true,
    },
    {
      id: '6',
      title: 'Yardım & Destek',
      subtitle: 'SSS, iletişim ve yardım',
      icon: 'help-circle',
      onPress: () => Alert.alert('Yardım', 'Yardım ve destek özelliği yakında gelecek!'),
      showChevron: true,
    },
    {
      id: '7',
      title: 'Bildirimler',
      subtitle: 'Sipariş ve kampanya bildirimleri',
      icon: 'notifications',
      onPress: () => {},
      rightComponent: (
        <Switch
          value={notificationsEnabled}
          onValueChange={setNotificationsEnabled}
          trackColor={{ false: Colors.gray[300], true: Colors.primary + '40' }}
          thumbColor={notificationsEnabled ? Colors.primary : Colors.gray[400]}
        />
      ),
    },
    {
      id: '8',
      title: 'Konum İzni',
      subtitle: 'Yakındaki restoranları bulmak için',
      icon: 'location',
      onPress: () => {},
      rightComponent: (
        <Switch
          value={locationEnabled}
          onValueChange={setLocationEnabled}
          trackColor={{ false: Colors.gray[300], true: Colors.primary + '40' }}
          thumbColor={locationEnabled ? Colors.primary : Colors.gray[400]}
        />
      ),
    },
  ];

  const handleEditProfile = () => {
    setShowEditModal(true);
  };

  const handleSaveProfile = () => {
    setShowEditModal(false);
    Alert.alert('Başarılı', 'Profil bilgileriniz güncellendi.');
  };

  const handleLogout = () => {
    Alert.alert(
      'Çıkış Yap',
      'Hesabınızdan çıkmak istediğinizden emin misiniz?',
      [
        { text: 'İptal', style: 'cancel' },
        {
          text: 'Çıkış Yap',
          style: 'destructive',
          onPress: () => navigation.navigate('Home' as never),
        },
      ]
    );
  };

  const handleInviteFriends = () => {
    Alert.alert(
      'Arkadaş Davet Et',
      'Arkadaşlarınızı davet ederek hem onlara hem de size avantajlar kazandırın!',
      [
        { text: 'İptal', style: 'cancel' },
        { text: 'Davet Et', onPress: () => {} },
      ]
    );
  };

  const renderProfileMenuItem = (item: ProfileMenuItem) => (
    <TouchableOpacity
      key={item.id}
      style={styles.menuItem}
      onPress={item.onPress}
    >
      <View style={styles.menuItemLeft}>
        <View style={styles.menuItemIcon}>
          <Ionicons name={item.icon} size={24} color={Colors.primary} />
        </View>
        <View style={styles.menuItemContent}>
          <Text style={styles.menuItemTitle}>{item.title}</Text>
          {item.subtitle && (
            <Text style={styles.menuItemSubtitle}>{item.subtitle}</Text>
          )}
        </View>
      </View>
      
      <View style={styles.menuItemRight}>
        {item.rightComponent || (
          item.showChevron && (
            <Ionicons name="chevron-forward" size={20} color={Colors.gray[400]} />
          )
        )}
      </View>
    </TouchableOpacity>
  );

  const renderPaymentMethod = (method: PaymentMethod) => (
    <View key={method.id} style={styles.paymentMethodCard}>
      <View style={styles.paymentMethodInfo}>
        <View style={styles.paymentMethodIcon}>
          <Ionicons name={method.icon} size={24} color={Colors.primary} />
        </View>
        <View style={styles.paymentMethodDetails}>
          <Text style={styles.paymentMethodName}>{method.name}</Text>
          {method.lastFour && (
            <Text style={styles.paymentMethodDetails}>
              **** **** **** {method.lastFour} • {method.expiryDate}
            </Text>
          )}
        </View>
      </View>
      {method.isDefault && (
        <View style={styles.defaultBadge}>
          <Text style={styles.defaultBadgeText}>Varsayılan</Text>
        </View>
      )}
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Profil</Text>
        <TouchableOpacity style={styles.settingsButton}>
          <Ionicons name="settings-outline" size={24} color={Colors.primary} />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Profile Card */}
        <Card style={styles.profileCard}>
          <View style={styles.profileHeader}>
            <TouchableOpacity style={styles.avatarContainer}>
              <Image source={{ uri: userInfo.avatar }} style={styles.avatar} />
              <View style={styles.avatarEditButton}>
                <Ionicons name="camera" size={16} color={Colors.white} />
              </View>
            </TouchableOpacity>
            
            <View style={styles.profileInfo}>
              <Text style={styles.userName}>{userInfo.name}</Text>
              <Text style={styles.userEmail}>{userInfo.email}</Text>
              <Text style={styles.userPhone}>{userInfo.phone}</Text>
            </View>
            
            <TouchableOpacity
              style={styles.editButton}
              onPress={handleEditProfile}
            >
              <Ionicons name="create-outline" size={20} color={Colors.primary} />
            </TouchableOpacity>
          </View>

          {/* Stats */}
          <View style={styles.statsContainer}>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>47</Text>
              <Text style={styles.statLabel}>Sipariş</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>12</Text>
              <Text style={styles.statLabel}>Favori</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>4.8</Text>
              <Text style={styles.statLabel}>Puan</Text>
            </View>
          </View>
        </Card>

        {/* Quick Actions */}
        <Card style={styles.quickActionsCard}>
          <Text style={styles.sectionTitle}>Hızlı İşlemler</Text>
          <View style={styles.quickActions}>
            <TouchableOpacity
              style={styles.quickActionButton}
              onPress={() => navigation.navigate('OrderTrack' as never)}
            >
              <Ionicons name="receipt" size={24} color={Colors.primary} />
              <Text style={styles.quickActionText}>Siparişlerim</Text>
            </TouchableOpacity>
            
            <TouchableOpacity
              style={styles.quickActionButton}
              onPress={handleInviteFriends}
            >
              <Ionicons name="gift" size={24} color={Colors.primary} />
              <Text style={styles.quickActionText}>Davet Et</Text>
            </TouchableOpacity>
            
            <TouchableOpacity
              style={styles.quickActionButton}
              onPress={() => setShowPaymentModal(true)}
            >
              <Ionicons name="card" size={24} color={Colors.primary} />
              <Text style={styles.quickActionText}>Ödeme</Text>
            </TouchableOpacity>
            
            <TouchableOpacity
              style={styles.quickActionButton}
              onPress={() => Alert.alert('Yardım', 'Yardım özelliği yakında gelecek!')}
            >
              <Ionicons name="help-circle" size={24} color={Colors.primary} />
              <Text style={styles.quickActionText}>Yardım</Text>
            </TouchableOpacity>
          </View>
        </Card>

        {/* Menu Items */}
        <Card style={styles.menuCard}>
          {profileMenuItems.map(renderProfileMenuItem)}
        </Card>

        {/* Logout Button */}
        <Button
          title="Çıkış Yap"
          onPress={handleLogout}
          variant="outline"
          size="large"
          style={styles.logoutButton}
        />

        {/* Bottom Spacing */}
        <View style={styles.bottomSpacing} />
      </ScrollView>

      {/* Edit Profile Modal */}
      <Modal
        visible={showEditModal}
        animationType="slide"
        presentationStyle="pageSheet"
      >
        <SafeAreaView style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <TouchableOpacity
              style={styles.modalCloseButton}
              onPress={() => setShowEditModal(false)}
            >
              <Text style={styles.modalCloseText}>İptal</Text>
            </TouchableOpacity>
            <Text style={styles.modalTitle}>Profili Düzenle</Text>
            <TouchableOpacity
              style={styles.modalSaveButton}
              onPress={handleSaveProfile}
            >
              <Text style={styles.modalSaveText}>Kaydet</Text>
            </TouchableOpacity>
          </View>
          
          <ScrollView style={styles.modalContent}>
            <View style={styles.avatarEditContainer}>
              <TouchableOpacity style={styles.avatarEditLarge}>
                <Image source={{ uri: userInfo.avatar }} style={styles.avatarEditImage} />
                <View style={styles.avatarEditOverlay}>
                  <Ionicons name="camera" size={32} color={Colors.white} />
                </View>
              </TouchableOpacity>
              <Text style={styles.avatarEditText}>Fotoğrafı değiştir</Text>
            </View>

            <Input
              label="Ad Soyad"
              value={userInfo.name}
              onChangeText={(text) => setUserInfo({ ...userInfo, name: text })}
              style={styles.modalInput}
            />

            <Input
              label="E-posta"
              value={userInfo.email}
              onChangeText={(text) => setUserInfo({ ...userInfo, email: text })}
              keyboardType="email-address"
              style={styles.modalInput}
            />

            <Input
              label="Telefon"
              value={userInfo.phone}
              onChangeText={(text) => setUserInfo({ ...userInfo, phone: text })}
              keyboardType="phone-pad"
              style={styles.modalInput}
            />
          </ScrollView>
        </SafeAreaView>
      </Modal>

      {/* Payment Methods Modal */}
      <Modal
        visible={showPaymentModal}
        animationType="slide"
        presentationStyle="pageSheet"
      >
        <SafeAreaView style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>Ödeme Yöntemleri</Text>
            <TouchableOpacity
              style={styles.modalCloseButton}
              onPress={() => setShowPaymentModal(false)}
            >
              <Ionicons name="close" size={24} color={Colors.text.primary} />
            </TouchableOpacity>
          </View>
          
          <ScrollView style={styles.modalContent}>
            {paymentMethods.map(renderPaymentMethod)}
            
            <TouchableOpacity
              style={styles.addPaymentButton}
              onPress={() => Alert.alert('Yeni Kart', 'Yeni kart ekleme özelliği yakında gelecek!')}
            >
              <Ionicons name="add-circle" size={24} color={Colors.primary} />
              <Text style={styles.addPaymentText}>Yeni kart ekle</Text>
            </TouchableOpacity>
          </ScrollView>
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
  settingsButton: {
    padding: 8,
  },
  scrollView: {
    flex: 1,
    paddingHorizontal: 24,
  },
  profileCard: {
    marginTop: 16,
    marginBottom: 16,
    padding: 20,
  },
  profileHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  avatarContainer: {
    position: 'relative',
    marginRight: 16,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: Colors.gray[200],
  },
  avatarEditButton: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  profileInfo: {
    flex: 1,
  },
  userName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: Colors.text.primary,
    marginBottom: 4,
  },
  userEmail: {
    fontSize: 14,
    color: Colors.text.secondary,
    marginBottom: 2,
  },
  userPhone: {
    fontSize: 14,
    color: Colors.text.secondary,
  },
  editButton: {
    padding: 8,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingTop: 20,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: Colors.primary,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 14,
    color: Colors.text.secondary,
  },
  statDivider: {
    width: 1,
    height: 40,
    backgroundColor: Colors.border,
  },
  quickActionsCard: {
    marginBottom: 16,
    padding: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.text.primary,
    marginBottom: 16,
  },
  quickActions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  quickActionButton: {
    alignItems: 'center',
    flex: 1,
  },
  quickActionText: {
    fontSize: 12,
    color: Colors.text.secondary,
    marginTop: 8,
    textAlign: 'center',
  },
  menuCard: {
    marginBottom: 16,
    padding: 0,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  menuItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  menuItemIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.gray[100],
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  menuItemContent: {
    flex: 1,
  },
  menuItemTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.text.primary,
    marginBottom: 2,
  },
  menuItemSubtitle: {
    fontSize: 14,
    color: Colors.text.secondary,
  },
  menuItemRight: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoutButton: {
    marginBottom: 20,
    borderColor: Colors.error,
  },
  bottomSpacing: {
    height: 20,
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
  modalCloseButton: {
    padding: 8,
  },
  modalCloseText: {
    fontSize: 16,
    color: Colors.gray[600],
  },
  modalSaveButton: {
    padding: 8,
  },
  modalSaveText: {
    fontSize: 16,
    color: Colors.primary,
    fontWeight: '600',
  },
  modalContent: {
    flex: 1,
    paddingHorizontal: 24,
    paddingVertical: 20,
  },
  avatarEditContainer: {
    alignItems: 'center',
    marginBottom: 32,
  },
  avatarEditLarge: {
    position: 'relative',
    marginBottom: 16,
  },
  avatarEditImage: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: Colors.gray[200],
  },
  avatarEditOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    borderRadius: 60,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarEditText: {
    fontSize: 16,
    color: Colors.primary,
    fontWeight: '600',
  },
  modalInput: {
    marginBottom: 16,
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
  paymentMethodInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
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
  paymentMethodDetails: {
    flex: 1,
  },
  paymentMethodName: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.text.primary,
    marginBottom: 4,
  },
  defaultBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    backgroundColor: Colors.primary,
  },
  defaultBadgeText: {
    fontSize: 12,
    color: Colors.white,
    fontWeight: '600',
  },
  addPaymentButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    backgroundColor: Colors.gray[100],
    borderRadius: 12,
    marginTop: 12,
  },
  addPaymentText: {
    fontSize: 16,
    color: Colors.primary,
    fontWeight: '600',
    marginLeft: 8,
  },
});

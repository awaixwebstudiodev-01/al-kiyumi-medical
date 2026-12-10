
import {
  EmailContext,
  PhoneContext,
  UpdateEmailContext,
  UpdateNameContext,
  UpdatePhoneContext,
  UserContext,
} from '@/context/user-context';

import { useContext, useState } from 'react';
import {
  Modal,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const menuItems = [
  { icon: '📋', title: 'My Medical Records', subtitle: 'View your health records' },
  { icon: '💊', title: 'My Prescriptions', subtitle: 'Manage your medicines' },
  { icon: '🔐', title: 'Change Password', subtitle: 'Update your account password' },
  { icon: '📅', title: 'Appointment History', subtitle: 'View previous visits' },
  { icon: '🌐', title: 'Language', subtitle: 'English / العربية' },
  { icon: '🔔', title: 'Notifications', subtitle: 'Manage your alerts' },
  { icon: '❓', title: 'Help & Support', subtitle: 'We are here to help' },
];

export default function ProfileScreen() {
  const userName = useContext(UserContext);
  const userEmail = useContext(EmailContext);
  const userPhone = useContext(PhoneContext);

  const updateName = useContext(UpdateNameContext);
  const updateEmail = useContext(UpdateEmailContext);
  const updatePhone = useContext(UpdatePhoneContext);

  const [notifications, setNotifications] = useState(true);
  const [passwordModalVisible, setPasswordModalVisible] = useState(false);
const [currentPassword, setCurrentPassword] = useState('');
const [newPassword, setNewPassword] = useState('');
const [confirmPassword, setConfirmPassword] = useState('');

  const [editModalVisible, setEditModalVisible] = useState(false);
  const [editName, setEditName] = useState(userName);
  const [editEmail, setEditEmail] = useState(userEmail);
  const [editPhone, setEditPhone] = useState(userPhone);

  const openEditModal = () => {
    setEditName(userName);
    setEditEmail(userEmail);
    setEditPhone(userPhone);
    setEditModalVisible(true);
  };

  const saveProfile = () => {
    if (!editName.trim() || !editEmail.trim() || !editPhone.trim()) {
      alert('Please fill in all fields.');
      return;
    }

    if (!editEmail.includes('@') || !editEmail.includes('.')) {
      alert('Please enter a valid email address.');
      return;
    }

    updateName(editName.trim());
    updateEmail(editEmail.trim());
    updatePhone(editPhone.trim());

    setEditModalVisible(false);
    alert('Profile updated successfully!');
  };

  return (
    <>
      <Modal
        visible={editModalVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setEditModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Edit Profile</Text>
            <Text style={styles.modalSubtitle}>
              Update your personal information.
            </Text>

            <Text style={styles.inputLabel}>Full Name</Text>
            <TextInput
              style={styles.modalInput}
              value={editName}
              onChangeText={setEditName}
              placeholder="Enter your name"
              placeholderTextColor="#9AAABA"
            />

            <Text style={styles.inputLabel}>Email Address</Text>
            <TextInput
              style={styles.modalInput}
              value={editEmail}
              onChangeText={setEditEmail}
              placeholder="Enter your email"
              placeholderTextColor="#9AAABA"
              keyboardType="email-address"
              autoCapitalize="none"
            />

            <Text style={styles.inputLabel}>Phone Number</Text>
            <TextInput
              style={styles.modalInput}
              value={editPhone}
              onChangeText={setEditPhone}
              placeholder="Enter your phone"
              placeholderTextColor="#9AAABA"
              keyboardType="phone-pad"
            />

            <TouchableOpacity
              style={styles.saveButton}
              onPress={saveProfile}
            >
              <Text style={styles.saveButtonText}>Save Changes</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.cancelButton}
              onPress={() => setEditModalVisible(false)}
            >
              <Text style={styles.cancelButtonText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

<Modal
  visible={passwordModalVisible}
  transparent
  animationType="slide"
  onRequestClose={() => setPasswordModalVisible(false)}
>
  <View style={styles.modalOverlay}>
    <View style={styles.modalContent}>
      <Text style={styles.modalTitle}>Change Password</Text>
      <Text style={styles.modalSubtitle}>
        Create a new secure password.
      </Text>

      <Text style={styles.inputLabel}>Current Password</Text>
      <TextInput
        style={styles.modalInput}
        value={currentPassword}
        onChangeText={setCurrentPassword}
        placeholder="Current password"
        secureTextEntry
      />

      <Text style={styles.inputLabel}>New Password</Text>
      <TextInput
        style={styles.modalInput}
        value={newPassword}
        onChangeText={setNewPassword}
        placeholder="New password"
        secureTextEntry
      />

      <Text style={styles.inputLabel}>Confirm New Password</Text>
      <TextInput
        style={styles.modalInput}
        value={confirmPassword}
        onChangeText={setConfirmPassword}
        placeholder="Confirm new password"
        secureTextEntry
      />

      <TouchableOpacity
        style={styles.saveButton}
        onPress={() => {
          if (!currentPassword || !newPassword || !confirmPassword) {
            alert('Please fill in all fields.');
            return;
          }

          if (newPassword.length < 6) {
            alert('Password must be at least 6 characters.');
            return;
          }

          if (newPassword !== confirmPassword) {
            alert('New passwords do not match.');
            return;
          }

          alert('Demo: Password updated successfully!');
          setCurrentPassword('');
          setNewPassword('');
          setConfirmPassword('');
          setPasswordModalVisible(false);
        }}
      >
        <Text style={styles.saveButtonText}>Update Password</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.cancelButton}
        onPress={() => setPasswordModalVisible(false)}
      >
        <Text style={styles.cancelButtonText}>Cancel</Text>
      </TouchableOpacity>
    </View>
  </View>
</Modal>

      <SafeAreaView style={styles.safeArea}>
        <ScrollView showsVerticalScrollIndicator={false}>
          <View style={styles.container}>
            <Text style={styles.brand}>AL KIYUMI</Text>
            <Text style={styles.brandSub}>
              MEDICAL COMPLEX & PHARMACY
            </Text>

            <Text style={styles.heading}>My Profile</Text>
            <Text style={styles.description}>
              Manage your personal information and preferences.
            </Text>

            <View style={styles.profileCard}>
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>
                  {userName
                    .trim()
                    .split(' ')
                    .map((word) => word[0])
                    .join('')
                    .slice(0, 2)
                    .toUpperCase()}
                </Text>
              </View>

              <Text style={styles.patientName}>{userName}</Text>
              <Text style={styles.patientEmail}>{userEmail}</Text>

              <View style={styles.memberBadge}>
                <Text style={styles.memberText}>PATIENT ACCOUNT</Text>
              </View>

              <TouchableOpacity
                style={styles.editButton}
                onPress={openEditModal}
              >
                <Text style={styles.editButtonText}>Edit Profile</Text>
              </TouchableOpacity>
            </View>

            <Text style={styles.sectionTitle}>
              Personal Information
            </Text>

            <View style={styles.detailsCard}>
              <View style={styles.detailRow}>
                <Text style={styles.detailIcon}>📱</Text>
                <View>
                  <Text style={styles.detailLabel}>Phone Number</Text>
                  <Text style={styles.detailValue}>{userPhone}</Text>
                </View>
              </View>

              <View style={styles.detailDivider} />

              <View style={styles.detailRow}>
                <Text style={styles.detailIcon}>📧</Text>
                <View>
                  <Text style={styles.detailLabel}>Email Address</Text>
                  <Text style={styles.detailValue}>{userEmail}</Text>
                </View>
              </View>
            </View>

            <Text style={styles.sectionTitle}>Account Settings</Text>

            <View style={styles.menuCard}>
              {menuItems.map((item, index) => (
                <TouchableOpacity
  key={item.title}
  style={[
    styles.menuItem,
    index !== menuItems.length - 1 && styles.menuDivider,
  ]}
  onPress={() => {
    if (item.title === 'Change Password') {
      setPasswordModalVisible(true);
    }
  }}
>
                  <View style={styles.menuIcon}>
                    <Text style={styles.menuEmoji}>{item.icon}</Text>
                  </View>

                  <View style={styles.menuInfo}>
                    <Text style={styles.menuTitle}>{item.title}</Text>
                    <Text style={styles.menuSubtitle}>
                      {item.subtitle}
                    </Text>
                  </View>

                  <Text style={styles.menuArrow}>›</Text>
                </TouchableOpacity>
              ))}
            </View>

            <View style={styles.notificationCard}>
              <View style={styles.notificationInfo}>
                <Text style={styles.notificationTitle}>
                  Push Notifications
                </Text>
                <Text style={styles.notificationSubtitle}>
                  Receive appointment updates and reminders.
                </Text>
              </View>

              <Switch
                value={notifications}
                onValueChange={setNotifications}
                trackColor={{ false: '#D5DEE7', true: '#168C91' }}
                thumbColor="#FFFFFF"
              />
            </View>

            <TouchableOpacity
              style={styles.logoutButton}
              onPress={() => alert('Demo: Logout action')}
            >
              <Text style={styles.logoutText}>Log Out</Text>
            </TouchableOpacity>

            <Text style={styles.version}>
              AL KIYUMI Medical App • Version 1.0.0
            </Text>
          </View>
        </ScrollView>
      </SafeAreaView>
    </>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F5F8FC',
  },
  container: {
    padding: 20,
    paddingBottom: 35,
  },
  brand: {
    fontSize: 22,
    fontWeight: '800',
    color: '#1766A6',
    letterSpacing: 1.5,
  },
  brandSub: {
    fontSize: 8,
    color: '#6B8195',
    letterSpacing: 1.1,
    marginTop: 3,
    fontWeight: '600',
  },
  heading: {
    fontSize: 27,
    fontWeight: '800',
    color: '#173B5C',
    marginTop: 32,
  },
  description: {
    fontSize: 12,
    color: '#8192A3',
    marginTop: 8,
    lineHeight: 19,
  },
  profileCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 22,
    alignItems: 'center',
    marginTop: 25,
    marginBottom: 28,
  },
  avatar: {
    width: 82,
    height: 82,
    borderRadius: 27,
    backgroundColor: '#E3F1F8',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    color: '#1766A6',
    fontSize: 26,
    fontWeight: '800',
  },
  patientName: {
    color: '#173B5C',
    fontSize: 19,
    fontWeight: '800',
    marginTop: 13,
  },
  patientEmail: {
    color: '#8798A8',
    fontSize: 12,
    marginTop: 5,
  },
  memberBadge: {
    backgroundColor: '#E8F5F2',
    paddingHorizontal: 13,
    paddingVertical: 7,
    borderRadius: 20,
    marginTop: 13,
  },
  memberText: {
    color: '#168C91',
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 0.7,
  },
  editButton: {
    borderWidth: 1,
    borderColor: '#1766A6',
    paddingHorizontal: 25,
    paddingVertical: 10,
    borderRadius: 11,
    marginTop: 16,
  },
  editButtonText: {
    color: '#1766A6',
    fontSize: 12,
    fontWeight: '700',
  },
  sectionTitle: {
    color: '#173B5C',
    fontSize: 16,
    fontWeight: '800',
    marginBottom: 13,
  },
  detailsCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    paddingHorizontal: 16,
    marginBottom: 27,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
  },
  detailIcon: {
    fontSize: 21,
    marginRight: 14,
  },
  detailLabel: {
    color: '#8798A8',
    fontSize: 10,
  },
  detailValue: {
    color: '#29465F',
    fontSize: 13,
    fontWeight: '700',
    marginTop: 5,
  },
  detailDivider: {
    height: 1,
    backgroundColor: '#EDF1F6',
  },
  menuCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    paddingHorizontal: 14,
    marginBottom: 18,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 15,
  },
  menuDivider: {
    borderBottomWidth: 1,
    borderBottomColor: '#EDF1F6',
  },
  menuIcon: {
    width: 39,
    height: 39,
    backgroundColor: '#F0F5FA',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  menuEmoji: {
    fontSize: 18,
  },
  menuInfo: {
    flex: 1,
    marginLeft: 12,
  },
  menuTitle: {
    color: '#29465F',
    fontSize: 12,
    fontWeight: '700',
  },
  menuSubtitle: {
    color: '#9AAABA',
    fontSize: 10,
    marginTop: 4,
  },
  menuArrow: {
    color: '#9AAABA',
    fontSize: 24,
  },
  notificationCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  notificationInfo: {
    flex: 1,
    paddingRight: 10,
  },
  notificationTitle: {
    color: '#29465F',
    fontSize: 13,
    fontWeight: '700',
  },
  notificationSubtitle: {
    color: '#9AAABA',
    fontSize: 10,
    marginTop: 5,
    lineHeight: 16,
  },
  logoutButton: {
    backgroundColor: '#FCEEEE',
    borderRadius: 13,
    paddingVertical: 15,
    alignItems: 'center',
  },
  logoutText: {
    color: '#D65D5D',
    fontSize: 13,
    fontWeight: '800',
  },
  version: {
    textAlign: 'center',
    color: '#A0ADBA',
    fontSize: 10,
    marginTop: 22,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(15, 35, 55, 0.55)',
    justifyContent: 'center',
    padding: 20,
  },
  modalContent: {
    backgroundColor: '#FFFFFF',
    borderRadius: 22,
    padding: 22,
  },
  modalTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: '#173B5C',
  },
  modalSubtitle: {
    fontSize: 12,
    color: '#8798A8',
    marginTop: 6,
    marginBottom: 20,
  },
  inputLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: '#29465F',
    marginBottom: 7,
    marginTop: 12,
  },
  modalInput: {
    borderWidth: 1,
    borderColor: '#DCE5ED',
    backgroundColor: '#F8FAFC',
    borderRadius: 11,
    paddingHorizontal: 13,
    paddingVertical: 12,
    fontSize: 14,
    color: '#173B5C',
  },
  saveButton: {
    backgroundColor: '#1766A6',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 24,
  },
  saveButtonText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '800',
  },
  cancelButton: {
    paddingVertical: 13,
    alignItems: 'center',
    marginTop: 5,
  },
  cancelButtonText: {
    color: '#8798A8',
    fontSize: 13,
    fontWeight: '700',
  },
});

import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
const services = [
  { icon: '🩺', title: 'Doctors', color: '#EAF3FF' },
  { icon: '📅', title: 'Appointments', color: '#E8F8F5' },
  { icon: '💊', title: 'Pharmacy', color: '#FFF4E8' },
  { icon: '🧪', title: 'Laboratory', color: '#F1EDFF' },
];

const doctors = [
  {
    name: 'Dr. Ahmed Hassan',
    specialty: 'General Physician',
    rating: '4.9',
    initials: 'AH',
  },
  {
    name: 'Dr. Sara Ali',
    specialty: 'Pediatrician',
    rating: '4.8',
    initials: 'SA',
  },
];

export default function HomeScreen() {
  const router = useRouter();
  const [search, setSearch] = useState('');
  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.container}>

          {/* HEADER */}
          <View style={styles.header}>
            <View>
              <Text style={styles.brand}>AL KIYUMI</Text>
              <Text style={styles.brandSub}>MEDICAL COMPLEX & PHARMACY</Text>
            </View>
            <TouchableOpacity style={styles.notification}>
              <Text style={styles.notificationIcon}>🔔</Text>
              <View style={styles.notificationDot} />
            </TouchableOpacity>
          </View>

          {/* WELCOME */}
          <View style={styles.welcome}>
            <View>
              <Text style={styles.greeting}>Hello, Welcome 👋</Text>
              <Text style={styles.welcomeTitle}>Your Health,{"\n"}Our Priority.</Text>
              <Text style={styles.welcomeSub}>
                Quality healthcare made simple.
              </Text>
            </View>
            <View style={styles.healthIcon}>
              <Text style={styles.healthEmoji}>🩺</Text>
            </View>
          </View>

          {/* SEARCH */}
          <View style={styles.searchBox}>
            <Text style={styles.searchIcon}>⌕</Text>
            <TextInput
  value={search}
  onChangeText={setSearch}
  placeholder="Search doctors, services..."
  placeholderTextColor="#91A1B3"
  style={styles.searchInput}
  returnKeyType="search"
onSubmitEditing={() =>
  router.push({
    pathname: '/doctors',
    params: { search },
  })
}
/>
          </View>

          {/* APPOINTMENT BANNER */}
          <View style={styles.banner}>
            <View style={styles.bannerContent}>
              <Text style={styles.bannerLabel}>ONLINE APPOINTMENTS</Text>
              <Text style={styles.bannerTitle}>
                Book Your{"\n"}Appointment
              </Text>
              <Text style={styles.bannerSub}>
                Get the care you deserve.
              </Text>
              <TouchableOpacity
  style={styles.bookButton}
  onPress={() => router.push('/appointments')}
>
                <Text style={styles.bookButtonText}>Book Now  →</Text>
              </TouchableOpacity>
            </View>
            <Text style={styles.bannerEmoji}>👨‍⚕️</Text>
          </View>

          {/* SERVICES */}
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Our Services</Text>
            <TouchableOpacity>
              <Text style={styles.seeAll}>See All</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.servicesGrid}>
            {services.map((service) => (
             <TouchableOpacity
  key={service.title}
  style={styles.serviceCard}
  onPress={() => {
    if (service.title === 'Doctors') {
      router.push('/doctors');
    } else if (service.title === 'Appointments') {
      router.push('/appointments');
    }
    else if (service.title === 'Pharmacy') {
  router.push('/pharmacy');
}
  }}
>
                <View
                  style={[
                    styles.serviceIcon,
                    { backgroundColor: service.color },
                  ]}
                >
                  <Text style={styles.serviceEmoji}>{service.icon}</Text>
                </View>
                <Text style={styles.serviceTitle}>{service.title}</Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* DOCTORS */}
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Top Doctors</Text>
            <TouchableOpacity>
              <Text style={styles.seeAll}>View All</Text>
            </TouchableOpacity>
          </View>

          {doctors.map((doctor) => (
            <TouchableOpacity key={doctor.name} style={styles.doctorCard}>
              <View style={styles.doctorAvatar}>
                <Text style={styles.doctorInitials}>{doctor.initials}</Text>
              </View>
              <View style={styles.doctorInfo}>
                <Text style={styles.doctorName}>{doctor.name}</Text>
                <Text style={styles.doctorSpecialty}>
                  {doctor.specialty}
                </Text>
                <Text style={styles.doctorRating}>★ {doctor.rating}</Text>
              </View>
              <Text style={styles.doctorArrow}>›</Text>
            </TouchableOpacity>
          ))}

          {/* FOOTER */}
          <Text style={styles.footer}>
            AL KIYUMI Medical Complex & Pharmacy
          </Text>
          <Text style={styles.footerSub}>
            Caring for you, every step of the way.
          </Text>

        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F5F8FC',
  },
  container: {
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 30,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 28,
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
  notification: {
    width: 44,
    height: 44,
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },
  notificationIcon: {
    fontSize: 19,
  },
  notificationDot: {
    position: 'absolute',
    width: 8,
    height: 8,
    backgroundColor: '#F26B6B',
    borderRadius: 4,
    top: 10,
    right: 10,
  },
  welcome: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 22,
  },
  greeting: {
    fontSize: 14,
    color: '#708397',
    marginBottom: 8,
  },
  welcomeTitle: {
    fontSize: 29,
    fontWeight: '800',
    color: '#173B5C',
    lineHeight: 35,
  },
  welcomeSub: {
    fontSize: 12,
    color: '#8192A3',
    marginTop: 8,
  },
  healthIcon: {
    width: 88,
    height: 88,
    borderRadius: 28,
    backgroundColor: '#E2F2FA',
    alignItems: 'center',
    justifyContent: 'center',
  },
  healthEmoji: {
    fontSize: 43,
  },
  searchBox: {
    height: 54,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: '#EDF1F6',
  },
  searchIcon: {
    fontSize: 28,
    color: '#7F95A9',
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 13,
    color: '#173B5C',
  },
  banner: {
    backgroundColor: '#1766A6',
    borderRadius: 22,
    padding: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 28,
    overflow: 'hidden',
  },
  bannerContent: {
    flex: 1,
  },
  bannerLabel: {
    color: '#BFE8F0',
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 1.2,
    marginBottom: 9,
  },
  bannerTitle: {
    color: '#FFFFFF',
    fontSize: 23,
    fontWeight: '800',
    lineHeight: 28,
  },
  bannerSub: {
    color: '#D6E9F7',
    fontSize: 11,
    marginTop: 7,
  },
  bookButton: {
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 15,
    alignSelf: 'flex-start',
    marginTop: 15,
  },
  bookButtonText: {
    color: '#1766A6',
    fontSize: 12,
    fontWeight: '700',
  },
  bannerEmoji: {
    fontSize: 65,
    marginLeft: 5,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 19,
    fontWeight: '800',
    color: '#173B5C',
  },
  seeAll: {
    color: '#168C91',
    fontSize: 12,
    fontWeight: '700',
  },
  servicesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 28,
  },
  serviceCard: {
    width: '48%',
    backgroundColor: '#FFFFFF',
    borderRadius: 17,
    padding: 14,
    marginBottom: 12,
  },
  serviceIcon: {
    width: 47,
    height: 47,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  serviceEmoji: {
    fontSize: 23,
  },
  serviceTitle: {
    color: '#29465F',
    fontSize: 13,
    fontWeight: '700',
  },
  doctorCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 17,
    padding: 13,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 11,
  },
  doctorAvatar: {
    width: 53,
    height: 53,
    borderRadius: 17,
    backgroundColor: '#E3F1F8',
    alignItems: 'center',
    justifyContent: 'center',
  },
  doctorInitials: {
    color: '#1766A6',
    fontWeight: '800',
    fontSize: 16,
  },
  doctorInfo: {
    flex: 1,
    marginLeft: 13,
  },
  doctorName: {
    color: '#173B5C',
    fontSize: 13,
    fontWeight: '800',
  },
  doctorSpecialty: {
    color: '#8798A8',
    fontSize: 11,
    marginTop: 4,
  },
  doctorRating: {
    color: '#D69B36',
    fontSize: 11,
    fontWeight: '700',
    marginTop: 5,
  },
  doctorArrow: {
    color: '#8FA3B5',
    fontSize: 26,
    paddingHorizontal: 5,
  },
  footer: {
    textAlign: 'center',
    color: '#547087',
    fontSize: 11,
    fontWeight: '700',
    marginTop: 20,
  },
  footerSub: {
    textAlign: 'center',
    color: '#A0ADBA',
    fontSize: 10,
    marginTop: 5,
  },
});

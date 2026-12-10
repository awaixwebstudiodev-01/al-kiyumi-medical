import { useLocalSearchParams, useRouter } from 'expo-router';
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

const doctors = [
  {
    initials: 'AH',
    name: 'Dr. Ahmed Hassan',
    specialty: 'General Physician',
    experience: '8 Years Experience',
    rating: '4.9',
    color: '#E3F1F8',
  },
  {
    initials: 'SA',
    name: 'Dr. Sara Ali',
    specialty: 'Pediatrician',
    experience: '6 Years Experience',
    rating: '4.8',
    color: '#E8F5F2',
  },
  {
    initials: 'MK',
    name: 'Dr. Mohammed Khan',
    specialty: 'Cardiologist',
    experience: '10 Years Experience',
    rating: '4.9',
    color: '#F1EDFF',
  },
  {
    initials: 'FA',
    name: 'Dr. Fatima Ahmed',
    specialty: 'Dermatologist',
    experience: '7 Years Experience',
    rating: '4.7',
    color: '#FFF1E8',
  },
];

export default function DoctorsScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ search?: string }>();
  const [search, setSearch] = useState(params.search || '');
 const filteredDoctors = doctors.filter((doctor) =>
  
  doctor.name.toLowerCase().includes(search.trim().toLowerCase()) ||
  doctor.specialty.toLowerCase().includes(search.trim().toLowerCase())
);
  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.container}>
          <Text style={styles.brand}>AL KIYUMI</Text>
          <Text style={styles.subtitle}>MEDICAL COMPLEX & PHARMACY</Text>

          <Text style={styles.heading}>Find Your Doctor</Text>
          <Text style={styles.description}>
            Choose the right specialist for your healthcare needs.
          </Text>

          <View style={styles.searchBox}>
            <Text style={styles.searchIcon}>⌕</Text>
            <TextInput
            value={search}
onChangeText={setSearch}
              placeholder="Search doctor or specialty..."
              placeholderTextColor="#91A1B3"
              style={styles.searchInput}
            />
          </View>

          <Text style={styles.sectionTitle}>Available Specialists</Text>
          <Text style={styles.count}>{doctors.length} Doctors</Text>

          {filteredDoctors.map((doctor) => (
            <View
  key={doctor.initials}
  style={styles.card}
>
              <View
                style={[
                  styles.avatar,
                  { backgroundColor: doctor.color },
                ]}
              >
                <Text style={styles.initials}>{doctor.initials}</Text>
              </View>

              <View style={styles.info}>
                <Text style={styles.name}>{doctor.name}</Text>
                <Text style={styles.specialty}>{doctor.specialty}</Text>
                <Text style={styles.experience}>{doctor.experience}</Text>
                <Text style={styles.rating}>★ {doctor.rating} Rating</Text>
                <TouchableOpacity
  style={styles.bookButton}
  onPress={() => router.push('/appointments')}
>
  <Text style={styles.bookButtonText}>Book Appointment</Text>
</TouchableOpacity>
              </View>

              </View>
          ))}

          <Text style={styles.footer}>Your Health, Our Priority.</Text>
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
    paddingTop: 18,
    paddingBottom: 30,
  },
  brand: {
    fontSize: 22,
    fontWeight: '800',
    color: '#1766A6',
    letterSpacing: 1.5,
  },
  subtitle: {
    fontSize: 8,
    color: '#6B8195',
    letterSpacing: 1.1,
    marginTop: 3,
    fontWeight: '600',
  },
  heading: {
    fontSize: 28,
    fontWeight: '800',
    color: '#173B5C',
    marginTop: 35,
  },
  description: {
    fontSize: 13,
    color: '#8192A3',
    marginTop: 8,
    lineHeight: 20,
  },
  searchBox: {
    height: 54,
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    marginTop: 25,
    marginBottom: 28,
    borderWidth: 1,
    borderColor: '#EDF1F6',
  },
  searchIcon: {
    fontSize: 27,
    color: '#7F95A9',
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 13,
    color: '#173B5C',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#173B5C',
  },
  count: {
    fontSize: 12,
    color: '#168C91',
    marginTop: 5,
    marginBottom: 15,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 13,
  },
  avatar: {
    width: 62,
    height: 68,
    borderRadius: 17,
    alignItems: 'center',
    justifyContent: 'center',
  },
  initials: {
    fontSize: 19,
    fontWeight: '800',
    color: '#1766A6',
  },
  info: {
    flex: 1,
    marginLeft: 13,
  },
  name: {
    fontSize: 14,
    fontWeight: '800',
    color: '#173B5C',
  },
  specialty: {
    fontSize: 12,
    color: '#168C91',
    marginTop: 5,
    fontWeight: '600',
  },
  experience: {
    fontSize: 11,
    color: '#8798A8',
    marginTop: 5,
  },
  rating: {
    fontSize: 11,
    color: '#D69B36',
    fontWeight: '700',
    marginTop: 6,
  },
  bookButton: {
  backgroundColor: '#1766A6',
  paddingVertical: 9,
  paddingHorizontal: 12,
  borderRadius: 8,
  marginTop: 10,
  alignSelf: 'flex-start',
},
bookButtonText: {
  color: '#FFFFFF',
  fontSize: 11,
  fontWeight: '700',
},
  arrow: {
    fontSize: 27,
    color: '#8FA3B5',
    paddingHorizontal: 5,
  },
  footer: {
    textAlign: 'center',
    color: '#8192A3',
    fontSize: 12,
    marginTop: 22,
  },
});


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

const dates = Array.from({ length: 5 }, (_, index) => {
  const date = new Date();
  date.setDate(date.getDate() + index);

  return {
    day: date.toLocaleDateString('en-US', {
      weekday: 'short',
    }).toUpperCase(),
    date: String(date.getDate()).padStart(2, '0'),
  };
});
const times = ['09:00 AM', '10:30 AM', '11:30 AM', '02:00 PM'];

export default function AppointmentsScreen() {
const [selectedDate, setSelectedDate] = useState(dates[0].date);
  const [selectedTime, setSelectedTime] = useState('10:30 AM');
  const unavailableTimes =
  selectedDate === dates[0].date
    ? ['09:00 AM']
    : selectedDate === dates[1].date
    ? ['11:30 AM']
    : [];
  const [patientName, setPatientName] = useState('');
  const [phone, setPhone] = useState('');

  const bookAppointment = () => {
    if (!patientName.trim() || !phone.trim()) {
      alert('Please enter your name and phone number.');
      return;
    }

    alert(
  'Appointment Confirmed! 🎉\n\n' +
  `Patient: ${patientName}\n` +
  `Date: ${selectedDate}\n` +
  `Time: ${selectedTime}\n\n` +
  'Your demo appointment has been booked successfully.'
);
setPatientName('');
setPhone('');
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.container}>
          <Text style={styles.brand}>AL KIYUMI</Text>
          <Text style={styles.brandSub}>MEDICAL COMPLEX & PHARMACY</Text>

          <Text style={styles.heading}>Book Appointment</Text>
          <Text style={styles.description}>
            Schedule your visit with our medical specialists.
          </Text>

          <View style={styles.infoBanner}>
            <Text style={styles.bannerIcon}>📅</Text>
            <View style={{ flex: 1 }}>
              <Text style={styles.bannerTitle}>Easy Online Booking</Text>
              <Text style={styles.bannerSub}>
                Choose your preferred date and time.
              </Text>
            </View>
          </View>

          <Text style={styles.sectionTitle}>Select Date</Text>
          <View style={styles.dateRow}>
            {dates.map((item) => (
              <TouchableOpacity
                key={item.date}
                onPress={() => {
  setSelectedDate(item.date);

  const unavailable =
    item.date === dates[0].date
      ? ['09:00 AM']
      : item.date === dates[1].date
      ? ['11:30 AM']
      : [];

  setSelectedTime(times.find(time => !unavailable.includes(time)) || '');
}}
                style={[
                  styles.dateCard,
                  selectedDate === item.date && styles.selectedDate,
                ]}
              >
                <Text
                  style={[
                    styles.dateDay,
                    selectedDate === item.date && styles.selectedText,
                  ]}
                >
                  {item.day}
                </Text>
                <Text
                  style={[
                    styles.dateNumber,
                    selectedDate === item.date && styles.selectedText,
                  ]}
                >
                  {item.date}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <Text style={styles.sectionTitle}>Available Time</Text>
          <View style={styles.timeGrid}>
            {times.map((time) => (
              <TouchableOpacity
  key={time}
  disabled={unavailableTimes.includes(time)}
  onPress={() => setSelectedTime(time)}
  style={[
    styles.timeCard,
    selectedTime === time && styles.selectedTime,
    unavailableTimes.includes(time) && styles.unavailableTime,
  ]}
>
                <Text
                  style={[
                    styles.timeText,
                    selectedTime === time && styles.selectedText,
                  ]}
                >
                  {time}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <Text style={styles.sectionTitle}>Patient Information</Text>

          <Text style={styles.inputLabel}>Full Name</Text>
          <TextInput
            value={patientName}
            onChangeText={setPatientName}
            placeholder="Enter your full name"
            placeholderTextColor="#9AAABA"
            style={styles.input}
          />

          <Text style={styles.inputLabel}>Phone Number</Text>
          <TextInput
            value={phone}
            onChangeText={setPhone}
            placeholder="Enter your phone number"
            placeholderTextColor="#9AAABA"
            keyboardType="phone-pad"
            style={styles.input}
          />

          <View style={styles.summary}>
            <Text style={styles.summaryTitle}>Appointment Summary</Text>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Selected Date</Text>
              <Text style={styles.summaryValue}>
  {selectedDate} {new Date().toLocaleDateString('en-US', { month: 'short' })}
</Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Selected Time</Text>
              <Text style={styles.summaryValue}>{selectedTime}</Text>
            </View>
          </View>

          <TouchableOpacity
            style={styles.bookButton}
            onPress={bookAppointment}
            activeOpacity={0.85}
          >
            <Text style={styles.bookButtonText}>Confirm Appointment →</Text>
          </TouchableOpacity>

          <Text style={styles.footer}>
            AL KIYUMI Medical Complex & Pharmacy
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({unavailableTime: {
  backgroundColor: '#EEF1F4',
  borderColor: '#E0E5EA',
  opacity: 0.5,
},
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
    color: '#8192A3',
    fontSize: 12,
    marginTop: 8,
    lineHeight: 19,
  },
  infoBanner: {
    backgroundColor: '#E6F3FA',
    borderRadius: 17,
    padding: 17,
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 24,
    marginBottom: 27,
  },
  bannerIcon: {
    fontSize: 30,
    marginRight: 13,
  },
  bannerTitle: {
    fontSize: 14,
    color: '#1766A6',
    fontWeight: '800',
  },
  bannerSub: {
    fontSize: 11,
    color: '#708397',
    marginTop: 5,
  },
  sectionTitle: {
    fontSize: 16,
    color: '#173B5C',
    fontWeight: '800',
    marginBottom: 14,
    marginTop: 8,
  },
  dateRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 25,
  },
  dateCard: {
    width: '18%',
    backgroundColor: '#FFFFFF',
    borderRadius: 13,
    paddingVertical: 13,
    alignItems: 'center',
  },
  selectedDate: {
    backgroundColor: '#1766A6',
  },
  dateDay: {
    color: '#8293A3',
    fontSize: 10,
    fontWeight: '700',
  },
  dateNumber: {
    color: '#173B5C',
    fontSize: 19,
    fontWeight: '800',
    marginTop: 6,
  },
  selectedText: {
    color: '#FFFFFF',
  },
  timeGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 25,
  },
  timeCard: {
    width: '48%',
    backgroundColor: '#FFFFFF',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 11,
    borderWidth: 1,
    borderColor: '#EAF0F5',
  },
  selectedTime: {
    backgroundColor: '#168C91',
    borderColor: '#168C91',
  },
  timeText: {
    color: '#49657C',
    fontSize: 12,
    fontWeight: '700',
  },
  inputLabel: {
    color: '#49657C',
    fontSize: 12,
    fontWeight: '700',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#FFFFFF',
    height: 51,
    borderRadius: 13,
    paddingHorizontal: 15,
    fontSize: 13,
    color: '#173B5C',
    marginBottom: 17,
    borderWidth: 1,
    borderColor: '#EAF0F5',
  },
  summary: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 17,
    marginTop: 8,
    marginBottom: 20,
  },
  summaryTitle: {
    color: '#173B5C',
    fontSize: 14,
    fontWeight: '800',
    marginBottom: 15,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  summaryLabel: {
    color: '#8798A8',
    fontSize: 12,
  },
  summaryValue: {
    color: '#1766A6',
    fontSize: 12,
    fontWeight: '800',
  },
  bookButton: {
    backgroundColor: '#1766A6',
    borderRadius: 14,
    paddingVertical: 17,
    alignItems: 'center',
  },
  bookButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '800',
  },
  footer: {
    color: '#8192A3',
    fontSize: 10,
    textAlign: 'center',
    marginTop: 25,
  },
});

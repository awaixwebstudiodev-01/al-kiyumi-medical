
import { useState } from 'react';
import {
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';

const categories = ['All', 'Pain Relief', 'Vitamins', 'Cold & Flu'];

const medicines = [
  {
    id: '1',
    name: 'Paracetamol 500mg',
    category: 'Pain Relief',
    price: '1.200 OMR',
    icon: '💊',
    color: '#EAF3FF',
  },
  {
    id: '2',
    name: 'Vitamin C',
    category: 'Vitamins',
    price: '2.500 OMR',
    icon: '🍊',
    color: '#FFF4E8',
  },
  {
    id: '3',
    name: 'Cough Syrup',
    category: 'Cold & Flu',
    price: '1.800 OMR',
    icon: '🧴',
    color: '#E8F8F5',
  },
  {
    id: '4',
    name: 'Multivitamin',
    category: 'Vitamins',
    price: '3.000 OMR',
    icon: '💊',
    color: '#F1EDFF',
  },
];

export default function PharmacyScreen() {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [cartCount, setCartCount] = useState(0);

  const filteredMedicines = medicines.filter((medicine) => {
    const matchesSearch = medicine.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      selectedCategory === 'All' ||
      medicine.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.container}>
          <View style={styles.header}>
            <View>
              <Text style={styles.brand}>AL KIYUMI</Text>
              <Text style={styles.brandSub}>
                MEDICAL COMPLEX & PHARMACY
              </Text>
            </View>

            <TouchableOpacity style={styles.cartButton}>
              <Text style={styles.cartIcon}>🛒</Text>
              <View style={styles.cartBadge}>
                <Text style={styles.cartBadgeText}>{cartCount}</Text>
              </View>
            </TouchableOpacity>
          </View>

          <Text style={styles.heading}>Our Pharmacy</Text>
          <Text style={styles.subtitle}>
            Find your healthcare essentials
          </Text>

          <View style={styles.searchBox}>
            <Text style={styles.searchIcon}>⌕</Text>
            <TextInput
              value={search}
              onChangeText={setSearch}
              placeholder="Search medicines..."
              placeholderTextColor="#91A1B3"
              style={styles.searchInput}
            />
          </View>

          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Categories</Text>
          </View>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.categoryScroll}
          >
            {categories.map((category) => (
              <TouchableOpacity
                key={category}
                onPress={() => setSelectedCategory(category)}
                style={[
                  styles.categoryButton,
                  selectedCategory === category &&
                    styles.categoryActive,
                ]}
              >
                <Text
                  style={[
                    styles.categoryText,
                    selectedCategory === category &&
                      styles.categoryTextActive,
                  ]}
                >
                  {category}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Available Medicines</Text>
            <Text style={styles.resultCount}>
              {filteredMedicines.length} items
            </Text>
          </View>

          <View style={styles.medicineGrid}>
            {filteredMedicines.map((medicine) => (
              <View key={medicine.id} style={styles.medicineCard}>
                <View
                  style={[
                    styles.medicineImage,
                    { backgroundColor: medicine.color },
                  ]}
                >
                  <Text style={styles.medicineEmoji}>
                    {medicine.icon}
                  </Text>
                </View>

                <Text style={styles.medicineName}>
                  {medicine.name}
                </Text>

                <Text style={styles.medicineCategory}>
                  {medicine.category}
                </Text>

                <Text style={styles.medicinePrice}>
                  {medicine.price}
                </Text>

                <TouchableOpacity
                  style={styles.addButton}
                  onPress={() => setCartCount((count) => count + 1)}
                >
                  <Text style={styles.addButtonText}>+ Add to Cart</Text>
                </TouchableOpacity>
              </View>
            ))}
          </View>

          {filteredMedicines.length === 0 && (
            <Text style={styles.emptyText}>
              No medicines found.
            </Text>
          )}

          <Text style={styles.disclaimer}>
            Demo medicine catalog. Prices and availability are illustrative.
            Please consult a pharmacist before using medicines.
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
    marginBottom: 30,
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
  cartButton: {
    width: 48,
    height: 48,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cartIcon: {
    fontSize: 21,
  },
  cartBadge: {
    position: 'absolute',
    top: -4,
    right: -4,
    backgroundColor: '#E85D5D',
    width: 19,
    height: 19,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cartBadgeText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '800',
  },
  heading: {
    fontSize: 27,
    fontWeight: '800',
    color: '#173B5C',
  },
  subtitle: {
    fontSize: 13,
    color: '#8192A3',
    marginTop: 6,
    marginBottom: 22,
  },
  searchBox: {
    height: 54,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    marginBottom: 26,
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
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#173B5C',
  },
  categoryScroll: {
    marginBottom: 27,
  },
  categoryButton: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 17,
    paddingVertical: 11,
    borderRadius: 13,
    marginRight: 9,
  },
  categoryActive: {
    backgroundColor: '#1766A6',
  },
  categoryText: {
    fontSize: 12,
    color: '#60778D',
    fontWeight: '600',
  },
  categoryTextActive: {
    color: '#FFFFFF',
  },
  resultCount: {
    fontSize: 11,
    color: '#8192A3',
  },
  medicineGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  medicineCard: {
    width: '48%',
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 13,
    marginBottom: 14,
  },
  medicineImage: {
    height: 110,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  medicineEmoji: {
    fontSize: 43,
  },
  medicineName: {
    fontSize: 13,
    fontWeight: '800',
    color: '#173B5C',
  },
  medicineCategory: {
    fontSize: 10,
    color: '#8192A3',
    marginTop: 5,
  },
  medicinePrice: {
    fontSize: 12,
    fontWeight: '800',
    color: '#1766A6',
    marginTop: 11,
    marginBottom: 11,
  },
  addButton: {
    backgroundColor: '#EAF3FF',
    paddingVertical: 10,
    borderRadius: 10,
    alignItems: 'center',
  },
  addButtonText: {
    color: '#1766A6',
    fontSize: 11,
    fontWeight: '800',
  },
  emptyText: {
    textAlign: 'center',
    color: '#8192A3',
    marginTop: 25,
  },
  disclaimer: {
    fontSize: 10,
    lineHeight: 16,
    color: '#91A1B3',
    textAlign: 'center',
    marginTop: 18,
  },
});

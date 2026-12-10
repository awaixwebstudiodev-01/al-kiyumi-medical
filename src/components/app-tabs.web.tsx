
import { TabList, Tabs, TabSlot, TabTrigger } from 'expo-router/ui';
import { Pressable, StyleSheet, View } from 'react-native';

const tabs = [
  { name: 'index', label: 'Home', href: '/' },
  { name: 'doctors', label: 'Doctors', href: '/doctors' },
  { name: 'appointments', label: 'Appointments', href: '/appointments' },
  { name: 'profile', label: 'Profile', href: '/profile' },
];

export default function AppTabs() {
  return (
    <Tabs>
      <TabSlot style={{ flex: 1 }} />
      <TabList style={styles.tabList}>
        {tabs.map((tab) => (
          <TabTrigger
            key={tab.name}
            name={tab.name}
            href={tab.href}
            asChild
          >
            <Pressable style={styles.tabButton}>
              {({ pressed }) => (
                <View style={[styles.tabContent, pressed && styles.pressed]}>
                  <TabTrigger.Label>{tab.label}</TabTrigger.Label>
                </View>
              )}
            </Pressable>
          </TabTrigger>
        ))}
      </TabList>
    </Tabs>
  );
}

const styles = StyleSheet.create({
  tabList: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 12,
    paddingHorizontal: 8,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
  },
  tabButton: {
    flex: 1,
    alignItems: 'center',
  },
  tabContent: {
    paddingVertical: 8,
    paddingHorizontal: 5,
  },
  pressed: {
    opacity: 0.6,
  },
});

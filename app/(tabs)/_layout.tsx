// app/(tabs)/_layout.tsx (Updated)

import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../../context/ThemeContext'; // Adjust path for Colors

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: Colors.primary, 
        tabBarInactiveTintColor: Colors.textSecondary,
        tabBarStyle: {
          backgroundColor: Colors.cardBackground, 
          borderTopColor: 'transparent',
          height: 60, // Adjust height for better look
          paddingBottom: 5,
        },
        headerShown: false,
      }}>
      
      <Tabs.Screen
        name="Homescreen" 
        options={{
          title: 'Home',
          tabBarIcon: ({ color }) => <Ionicons name="home-outline" size={24} color={color} />,
        }}
      />
      
      {/* You need to create files for these placeholder tabs: app/(tabs)/Notification.tsx, etc. */}
      <Tabs.Screen
        name="Notification" 
        options={{
          title: 'Notification',
          tabBarIcon: ({ color }) => <Ionicons name="notifications-outline" size={24} color={color} />,
        }}
      />
      
      <Tabs.Screen
        name="Search"
        options={{
          title: 'Search',
          tabBarIcon: ({ color }) => <Ionicons name="search-outline" size={24} color={color} />,
        }}
      />
      
      <Tabs.Screen
        name="Profile" 
        options={{
          title: 'Profile',
          tabBarIcon: ({ color }) => <Ionicons name="person-outline" size={24} color={color} />,
        }}
      />
      
    </Tabs>
  );
}
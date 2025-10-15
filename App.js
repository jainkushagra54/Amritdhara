import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

import HomeScreen from './screens/HomeScreen';
import SensorsScreen from './screens/SensorsScreen';
import AlertsScreen from './screens/AlertsScreen';
import DevicesScreen from './screens/DevicesScreen';
import SettingsScreen from './screens/SettingsScreen';

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          headerShown: true,
          tabBarShowLabel: true,
          tabBarActiveTintColor: '#0A84FF',
          tabBarInactiveTintColor: '#888',
          tabBarStyle: { height: 58, paddingBottom: 6, paddingTop: 6 },
          tabBarIcon: ({ color, size }) => {
            let iconName = 'home';
            if (route.name === 'Home') iconName = 'home';
            else if (route.name === 'Sensors') iconName = 'podium-outline';
            else if (route.name === 'Alerts') iconName = 'warning-outline';
            else if (route.name === 'Devices') iconName = 'hardware-chip-outline';
            else if (route.name === 'Settings') iconName = 'settings-outline';
            return <Ionicons name={iconName} size={size} color={color} />;
          },
        })}
      >
        <Tab.Screen name="Home" component={HomeScreen} options={{ title: 'Home' }} />
        <Tab.Screen name="Sensors" component={SensorsScreen} options={{ title: 'Sensors' }} />
        <Tab.Screen name="Alerts" component={AlertsScreen} options={{ title: 'Alerts' }} />
        <Tab.Screen name="Devices" component={DevicesScreen} options={{ title: 'Devices' }} />
        <Tab.Screen name="Settings" component={SettingsScreen} options={{ title: 'Settings' }} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}

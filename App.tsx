import React from 'react';
import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { useTheme, ThemeProvider } from './screens/ThemeContext';

import SplashScreen from './screens/SplashScreen';
import HomeScreen from './screens/HomeScreen';
import SelectCurrencyScreen from './screens/SelectCurrencyScreen';
import HistoryScreen from './screens/HistoryScreen';
import RatesScreen from './screens/RatesScreen';
import SettingsScreen from './screens/SettingsScreen';
import AboutScreen from './screens/AboutScreen';

const Stack = createStackNavigator();

function AppNavigator() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const navTheme = {
    ...DefaultTheme,
    colors: {
      ...DefaultTheme.colors,
      background: isDark ? '#0e0f13' : '#f5f5f5',
      card: isDark ? '#1a1b20' : '#ffffff',
      text: isDark ? '#fff' : '#000',
      border: isDark ? '#2a2a2a' : '#ddd',
      primary: '#d1a700',
    },
  };

  return (
    <NavigationContainer theme={navTheme}>
      <Stack.Navigator
        initialRouteName="Splash"
        screenOptions={{
          headerStyle: { backgroundColor: isDark ? '#24252a' : '#ffffff' },
          headerTintColor: isDark ? '#ffffff' : '#000000',
          headerTitleStyle: { fontWeight: 'bold' },
        }}
      >
        <Stack.Screen name="Splash" component={SplashScreen} options={{ headerShown: false }} />
        <Stack.Screen name="Home" component={HomeScreen} options={{ title: 'Currency Converter' }} />
        <Stack.Screen name="SelectCurrency" component={SelectCurrencyScreen} options={{ title: 'Select Currency' }} />
        <Stack.Screen name="History" component={HistoryScreen} options={{ title: 'Conversion History' }} />
        <Stack.Screen name="Rates" component={RatesScreen} options={{ title: 'Exchange Rates' }} />
        <Stack.Screen name="Settings" component={SettingsScreen} options={{ title: 'Settings' }} />
        <Stack.Screen name="About" component={AboutScreen} options={{ title: 'About App' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AppNavigator />
    </ThemeProvider>
  );
}

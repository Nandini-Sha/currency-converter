import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Switch,
  TouchableOpacity,
  Alert,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useTheme } from './ThemeContext';

export default function SettingsScreen({ navigation }: any) {
  const { theme, toggleTheme } = useTheme();
  const darkMode = theme === 'dark';

  const handleClearHistory = async () => {
    Alert.alert(
      'Clear History',
      'Are you sure you want to delete all conversion history?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Yes, Clear',
          style: 'destructive',
          onPress: async () => {
            await AsyncStorage.removeItem('conversionHistory');
            Alert.alert('Success', 'Conversion history cleared!');
          },
        },
      ]
    );
  };

  const colors = darkMode
    ? {
        background: '#0e0f13',
        card: '#1a1b20',
        text: '#fff',
        accent: '#d1a700',
        secondary: '#ccc',
      }
    : {
        background: '#f5f5f5',
        card: '#fff',
        text: '#000',
        accent: '#d1a700',
        secondary: '#444',
      };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Text style={[styles.title, { color: colors.accent }]}>App Settings</Text>

      {/* Dark Mode Switch */}
      <View style={[styles.settingRow, { backgroundColor: colors.card }]}>
        <Text style={[styles.label, { color: colors.text }]}>Dark Mode</Text>
        <Switch
          value={darkMode}
          onValueChange={toggleTheme}
          thumbColor={darkMode ? colors.accent : '#ccc'}
          trackColor={{ true: `${colors.accent}55`, false: '#999' }}
        />
      </View>

      {/* Clear History */}
      <TouchableOpacity
        style={[styles.button, { backgroundColor: colors.accent }]}
        onPress={handleClearHistory}
      >
        <Text style={[styles.buttonText, { color: '#000' }]}>
          Clear Conversion History
        </Text>
      </TouchableOpacity>

      {/* About App */}
      <TouchableOpacity
        style={[styles.button, { backgroundColor: colors.card }]}
        onPress={() => navigation.navigate('About')}
      >
        <Text style={[styles.buttonText, { color: colors.accent }]}>
          About App
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 30,
  },
  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderRadius: 10,
    padding: 15,
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
  },
  button: {
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: 'center',
    marginVertical: 10,
  },
  buttonText: {
    fontWeight: '700',
    fontSize: 16,
  },
});

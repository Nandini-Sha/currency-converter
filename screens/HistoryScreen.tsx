import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useTheme } from './ThemeContext'; // ✅ Import Theme Hook

interface ConversionItem {
  id: string;
  from: string;
  to: string;
  amount: number;
  result: number;
  date: string;
}

export default function HistoryScreen() {
  const { theme } = useTheme(); // ✅ Access current theme
  const [history, setHistory] = useState<ConversionItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadHistory();
  }, []);

  const loadHistory = async () => {
    try {
      setLoading(true);
      const data = await AsyncStorage.getItem('conversionHistory');
      if (data) {
        setHistory(JSON.parse(data));
      }
    } catch (error) {
      console.error(error);
      Alert.alert('Error', 'Failed to load history');
    } finally {
      setLoading(false);
    }
  };

  const clearHistory = async () => {
    Alert.alert('Clear History', 'Are you sure you want to delete all records?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Clear',
        style: 'destructive',
        onPress: async () => {
          await AsyncStorage.removeItem('conversionHistory');
          setHistory([]);
        },
      },
    ]);
  };

  if (loading) {
    return (
      <View
        style={[
          styles.loadingContainer,
          { backgroundColor: theme === 'dark' ? '#0e0f13' : '#f2f2f2' },
        ]}
      >
        <ActivityIndicator color={theme === 'dark' ? '#d1a700' : '#333'} size="large" />
      </View>
    );
  }

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: theme === 'dark' ? '#0e0f13' : '#ffffff' },
      ]}
    >
      <Text
        style={[
          styles.title,
          { color: theme === 'dark' ? '#d1a700' : '#222' },
        ]}
      >
        Conversion History
      </Text>

      {history.length === 0 ? (
        <Text
          style={[
            styles.emptyText,
            { color: theme === 'dark' ? '#888' : '#666' },
          ]}
        >
          No past conversions found.
        </Text>
      ) : (
        <FlatList
          data={[...history].reverse()}
          keyExtractor={item => item.id}
          renderItem={({ item }) => (
            <View
              style={[
                styles.card,
                {
                  backgroundColor: theme === 'dark' ? '#1a1b20' : '#f8f8f8',
                  borderLeftColor: theme === 'dark' ? '#d1a700' : '#d1a700',
                },
              ]}
            >
              <Text
                style={[
                  styles.text,
                  { color: theme === 'dark' ? '#fff' : '#111' },
                ]}
              >
                {item.amount} {item.from} → {item.to}
              </Text>
              <Text
                style={[
                  styles.result,
                  { color: theme === 'dark' ? '#d1a700' : '#d1a700' },
                ]}
              >
                = {item.result.toFixed(2)} {item.to}
              </Text>
              <Text
                style={[
                  styles.date,
                  { color: theme === 'dark' ? '#888' : '#666' },
                ]}
              >
                {item.date}
              </Text>
            </View>
          )}
        />
      )}

      {history.length > 0 && (
        <TouchableOpacity
          style={[
            styles.clearButton,
            { backgroundColor: theme === 'dark' ? '#d1a700' : '#333' },
          ]}
          onPress={clearHistory}
        >
          <Text
            style={[
              styles.clearText,
              { color: theme === 'dark' ? '#000' : '#fff' },
            ]}
          >
            Clear History
          </Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, paddingTop: 40 },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 20,
  },
  card: {
    borderRadius: 10,
    padding: 16,
    marginBottom: 12,
    borderLeftWidth: 3,
  },
  text: { fontSize: 16, fontWeight: '600' },
  result: { fontSize: 16, marginTop: 4 },
  date: { fontSize: 12, marginTop: 4 },
  emptyText: {
    fontSize: 16,
    textAlign: 'center',
    marginTop: 40,
  },
  clearButton: {
    borderRadius: 10,
    alignItems: 'center',
    paddingVertical: 12,
    marginTop: 20,
  },
  clearText: {
    fontWeight: '700',
    fontSize: 16,
  },
});

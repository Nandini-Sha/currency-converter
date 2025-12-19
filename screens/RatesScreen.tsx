import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  DimensionValue,
  FlatList,
  RefreshControl,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useTheme } from './ThemeContext'; // ✅ Make sure this path is correct

const API_KEY = 'c0fa38553e8f9707ce9c12bda17367b6';
const BASE_CURRENCY = 'USD';

export default function RatesScreen() {
  const [rates, setRates] = useState<Record<string, number>>({});
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const { theme } = useTheme();
  const darkMode = theme === 'dark';

  // 🎨 Define colors for both themes
  const colors = darkMode
    ? {
        background: '#0e0f13',
        text: '#fff',
        accent: '#d1a700',
        secondary: '#aaa',
        barBg: '#2a2a2a',
      }
    : {
        background: '#f5f5f5',
        text: '#000',
        accent: '#d1a700',
        secondary: '#555',
        barBg: '#ddd',
      };

  const fetchRates = async () => {
    try {
      setLoading(true);
      const response = await fetch(
        `https://api.currencylayer.com/live?access_key=${API_KEY}&source=${BASE_CURRENCY}`
      );
      const data = await response.json();

      if (data.success) {
        const formattedRates: Record<string, number> = {};
        Object.keys(data.quotes).forEach((key) => {
          formattedRates[key.replace(BASE_CURRENCY, '')] = data.quotes[key];
        });
        setRates(formattedRates);
      } else {
        alert('Error fetching rates: ' + (data.error.info || 'Unknown error'));
      }
    } catch (error) {
      alert('Failed to fetch exchange rates');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchRates();
  }, []);

  if (loading) {
    return (
      <View
        style={[styles.loadingContainer, { backgroundColor: colors.background }]}
      >
        <ActivityIndicator size="large" color={colors.accent} />
        <Text style={[styles.loadingText, { color: colors.secondary }]}>
          Loading live exchange rates...
        </Text>
      </View>
    );
  }

  const values = Object.values(rates);
  const minRate = Math.min(...values);
  const maxRate = Math.max(...values);

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Text style={[styles.title, { color: colors.accent }]}>
        Live Exchange Rates (Base: {BASE_CURRENCY})
      </Text>

      <FlatList
        data={Object.entries(rates)}
        keyExtractor={([currency]) => currency}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={() => {
              setRefreshing(true);
              fetchRates();
            }}
            tintColor={colors.accent}
          />
        }
        renderItem={({ item }) => {
          const [currency, value] = item;
          const normalizedWidth =
            ((value - minRate) / (maxRate - minRate)) * 80 + 20;

          const widthPercent: DimensionValue = `${normalizedWidth}%`;

          return (
            <View style={styles.rateRow}>
              <Text style={[styles.currency, { color: colors.text }]}>
                {currency}
              </Text>
              <View
                style={[styles.barContainer, { backgroundColor: colors.barBg }]}
              >
                <View
                  style={[
                    styles.bar,
                    { width: widthPercent, backgroundColor: colors.accent },
                  ]}
                />
              </View>
              <Text style={[styles.value, { color: colors.accent }]}>
                {value.toFixed(2)}
              </Text>
            </View>
          );
        }}
      />
    </View>
  );
}

/* ---------- Styles ---------- */
const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 40,
    paddingHorizontal: 15,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: { marginTop: 10 },
  title: {
    fontSize: 32,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 20,
  },
  rateRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 6,
  },
  currency: {
    width: 60,
    fontSize: 15,
  },
  barContainer: {
    flex: 1,
    height: 10,
    borderRadius: 5,
    marginHorizontal: 8,
  },
  bar: {
    height: 10,
    borderRadius: 5,
  },
  value: {
    fontSize: 15,
    width: 70,
    textAlign: 'right',
  },
});

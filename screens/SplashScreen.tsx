import React, { useEffect } from 'react';
import { View, Text, StyleSheet, ActivityIndicator, StatusBar, Dimensions, Image } from 'react-native';

const { width } = Dimensions.get('window');
const BOX_WIDTH = Math.min(360, Math.round(width * 0.9));

export default function SplashScreen({ navigation }: any) {
  useEffect(() => {
    const timer = setTimeout(() => {
      navigation.replace('Home');
    }, 2000);

    return () => clearTimeout(timer);
  }, [navigation]);

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor="#0e0f13" barStyle="light-content" />
      <View style={styles.card}>
        {/* Logo instead of emoji */}
        <Image 
          source={require('../assets/logo.jpeg')} // <-- replace with your image file
          style={styles.logo} 
          resizeMode="contain"
        />
        <Text style={styles.title}>Currency Converter</Text>
        <ActivityIndicator size="large" color="#d1a700" style={{ marginTop: 20 }} />
        <Text style={styles.subtitle}>Loading...</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0e0f13',
    justifyContent: 'center',
    alignItems: 'center',
  },
  card: {
    width: BOX_WIDTH,
    backgroundColor: '#1a1b20',
    borderRadius: 14,
    padding: 30,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.5,
    shadowRadius: 10,
    elevation: 6,
  },
  logo: {
    width: 80,
    height: 80,
    marginBottom: 16,
  },
  title: {
    color: '#fff',
    fontSize: 28,
    fontWeight: '800',
  },
  subtitle: {
    color: '#d1a700',
    fontSize: 14,
    marginTop: 12,
  },
});

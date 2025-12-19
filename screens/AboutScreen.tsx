import { Ionicons, MaterialIcons } from '@expo/vector-icons';
import React from 'react';
import {
  Dimensions,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useTheme } from './ThemeContext';

const { width } = Dimensions.get('window');
const BOX_WIDTH = Math.min(380, Math.round(width * 0.9));

export default function AboutScreen() {
  const { theme } = useTheme();

  const isDark = theme === 'dark';
  const colors = {
    background: isDark ? '#0e0f13' : '#f5f5f5',
    card: isDark ? '#1a1b20' : '#ffffff',
    text: isDark ? '#ffffff' : '#222222',
    subText: isDark ? '#aaa' : '#555',
    accent: isDark ? '#d1a700' : '#333333',
  };

  return (
    <ScrollView
      contentContainerStyle={[
        styles.container,
        { backgroundColor: colors.background },
      ]}
      showsVerticalScrollIndicator={false}
    >
      <View style={[styles.card, { backgroundColor: colors.card }]}>
        {/* Logo + Title */}
        <Image source={require('../assets/logo.jpeg')} style={styles.logo} />
        <Text style={[styles.title, { color: colors.text }]}>
          Currency Converter
        </Text>
        <Text style={[styles.subtitle, { color: colors.subText }]}>
          Quick. Accurate. Simple.
        </Text>

        {/* App Description */}
        <Text style={[styles.desc, { color: colors.subText }]}>
          This app provides live currency conversion with real-time exchange
          rates. Track conversions, review your history, and personalize the
          experience with light or dark mode — all in one elegant interface.
        </Text>

        {/* Divider */}
        <View style={[styles.divider, { backgroundColor: colors.accent }]} />

        {/* App Info Section */}
        <View style={styles.infoSection}>
          <View style={styles.infoRow}>
            <Ionicons name="information-circle-outline" size={20} color={colors.accent} />
            <Text style={[styles.label, { color: colors.accent }]}>Version:</Text>
            <Text style={[styles.info, { color: colors.text }]}>v1.0.0</Text>
          </View>

          <View style={styles.infoRow}>
            <MaterialIcons name="code" size={20} color={colors.accent} />
            <Text style={[styles.label, { color: colors.accent }]}>Built With:</Text>
            <Text style={[styles.info, { color: colors.text }]}>
              React Native + Expo
            </Text>
          </View>

          <View style={styles.infoRow}>
            <Ionicons name="people-outline" size={20} color={colors.accent} />
            <Text style={[styles.label, { color: colors.accent }]}>
              Developed By:
            </Text>
            <Text style={[styles.info, { color: colors.text }]}>
              Nandini
            </Text>
          </View>

          <View style={styles.infoRow}>
            <MaterialIcons name="email" size={20} color={colors.accent} />
            <Text style={[styles.label, { color: colors.accent }]}>Contact:</Text>
            <Text style={[styles.info, { color: colors.text }]}>
              pnnandu808@gmail.com
            </Text>
          </View>
        </View>

        {/* Divider */}
        <View style={[styles.divider, { backgroundColor: colors.accent }]} />

        {/* Features Section */}
        <View style={styles.features}>
          <Text style={[styles.sectionTitle, { color: colors.accent }]}>
            Key Features
          </Text>
          {[
            'Real-time currency conversion',
            'Live exchange rates via API',
            'Conversion history tracking',
            'Theme switch (Dark / Light)',
            'Fully responsive mobile design',
          ].map((item, index) => (
            <Text key={index} style={[styles.featureItem, { color: colors.subText }]}>
              {item}
            </Text>
          ))}
        </View>

        {/* Footer */}
        <Text style={[styles.footer, { color: colors.subText }]}>
          © 2025 Currency Converter — Made with love for college project
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    alignItems: 'center',
    paddingVertical: 25,
  },
  card: {
    width: BOX_WIDTH,
    borderRadius: 16,
    padding: 22,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 8,
  },
  logo: {
    width: 90,
    height: 90,
    marginBottom: 14,
    resizeMode: 'contain',
  },
  title: {
    fontSize: 26,
    fontWeight: '800',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 15,
    marginTop: 4,
    textAlign: 'center',
    fontStyle: 'italic',
  },
  desc: {
    fontSize: 16,
    textAlign: 'center',
    lineHeight: 22,
    marginTop: 16,
  },
  divider: {
    height: 2,
    width: '100%',
    opacity: 0.5,
    marginVertical: 18,
  },
  infoSection: {
    width: '100%',
    marginBottom: 10,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  label: {
    fontWeight: '700',
    fontSize: 15,
    marginLeft: 6,
  },
  info: {
    fontSize: 15,
    marginLeft: 4,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 10,
    textAlign: 'center',
  },
  features: {
    width: '100%',
    marginTop: 6,
  },
  featureItem: {
    fontSize: 15,
    marginVertical: 3,
    textAlign: 'center',
  },
  footer: {
    fontSize: 13,
    textAlign: 'center',
    marginTop: 20,
  },
});

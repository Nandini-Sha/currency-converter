import React, { useEffect, useRef } from 'react';
import {
  Animated,
  Dimensions,
  Easing,
  Pressable,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View
} from 'react-native';
import { useTheme } from './ThemeContext';

const { width } = Dimensions.get('window');
const BUTTON_WIDTH = Math.min(360, Math.round(width * 0.9));

type Props = {
  navigation: any;
};

export default function HomeScreen({ navigation }: Props) {
  const { theme } = useTheme();
  const darkMode = theme === 'dark';

  // Animated values for header & entry
  const headerTranslate = useRef(new Animated.Value(-24)).current;
  const headerOpacity = useRef(new Animated.Value(0)).current;
  const buttonsScale = useRef(new Animated.Value(0.96)).current;

  useEffect(() => {
    Animated.sequence([
      Animated.parallel([
        Animated.timing(headerTranslate, {
          toValue: 0,
          duration: 550,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true,
        }),
        Animated.timing(headerOpacity, {
          toValue: 1,
          duration: 550,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true,
        }),
      ]),
      Animated.timing(buttonsScale, {
        toValue: 1,
        duration: 400,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
    ]).start();
  }, [headerTranslate, headerOpacity, buttonsScale]);

  const colors = darkMode
    ? {
        backgroundTop: '#07080a',
        backgroundBottom: '#15161a',
        card: '#121316',
        text: '#ffffff',
        accent: '#ffd24d',
        subtitle: '#bdbdbd',
        button: '#0f1114',
        pressed: '#1a1a20',
        headerBox: '#ffd700', // solid yellow
        headerText: '#000000', // black text
        glass: 'rgba(255,255,255,0.04)',
      }
    : {
        backgroundTop: '#fffdf6',
        backgroundBottom: '#f3f4f6',
        card: '#ffffff',
        text: '#0a0a0a',
        accent: '#d1a700',
        subtitle: '#444444',
        button: '#ffffff',
        pressed: '#f2f2f2',
        headerBox: '#ffd700', // solid yellow
        headerText: '#000000', // black text
        glass: 'rgba(0,0,0,0.02)',
      };

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: colors.backgroundTop }]}>
      <StatusBar
        backgroundColor={colors.headerBox}
        barStyle={darkMode ? 'light-content' : 'dark-content'}
      />

      <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
        {/* Animated Header */}
        <AnimatedHeader
          title="Welcome Back"
          subtitle="Smart conversions • Live rates • Fast history"
          colors={colors}
          translateY={headerTranslate}
          opacity={headerOpacity}
        />

        {/* Main card with buttons */}
        <Animated.View
          style={[
            styles.card,
            {
              backgroundColor: colors.card,
              shadowColor: darkMode ? '#000' : '#bcbcbc',
              transform: [{ scale: buttonsScale }],
            },
          ]}
        >
          {/* Trending widget */}
          <TrendingWidget colors={colors} />

          {/* Buttons */}
          <CustomButton
            title="Select Currency"
            subtitle="Choose base & target"
            emoji="💱"
            colors={colors}
            onPress={() => navigation.navigate('SelectCurrency')}
          />
          <CustomButton
            title="View Rates"
            subtitle="Live exchange rates"
            emoji="📈"
            colors={colors}
            onPress={() => navigation.navigate('Rates')}
          />
          <CustomButton
            title="Conversion History"
            subtitle="See past conversions"
            emoji="🕒"
            colors={colors}
            onPress={() => navigation.navigate('History')}
          />
          <CustomButton
            title="Settings"
            subtitle="Preferences & defaults"
            emoji="⚙️"
            colors={colors}
            onPress={() => navigation.navigate('Settings')}
          />
          <CustomButton
            title="About App"
            subtitle="App info & credits"
            emoji="ℹ️"
            colors={colors}
            onPress={() => navigation.navigate('About')}
          />
        </Animated.View>

        <Text style={[styles.footer, { color: colors.subtitle }]}>
          Made with ♥ • Optimized for dark & light themes
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

/* ---------- Animated Header ---------- */
function AnimatedHeader({
  title,
  subtitle,
  colors,
  translateY,
  opacity,
}: {
  title: string;
  subtitle?: string;
  colors: any;
  translateY: Animated.Value;
  opacity: Animated.Value;
}) {
  return (
    <Animated.View
      style={{
        width: BUTTON_WIDTH,
        paddingVertical: 26,
        paddingHorizontal: 20,
        borderRadius: 16,
        marginBottom: 22,
        backgroundColor: colors.headerBox, // solid yellow
        transform: [{ translateY }],
        opacity,
        shadowColor: colors.accent,
        shadowOpacity: 0.2,
        shadowRadius: 12,
        shadowOffset: { width: 0, height: 6 },
        elevation: 8,
      }}
    >
      <View style={{ alignItems: 'center' }}>
        <Text style={{ fontSize: 28, fontWeight: '900', color: colors.headerText }}>
          {title}
        </Text>
        <Text style={{ fontSize: 13, marginTop: 8, fontWeight: '600', color: colors.subtitle }}>
          {subtitle}
        </Text>
      </View>
    </Animated.View>
  );
}

/* ---------- Trending Widget ---------- */
function TrendingWidget({ colors }: { colors: any }) {
  const trends = [
    { pair: 'USD → INR', delta: '+0.62%' },
    { pair: 'EUR → INR', delta: '-0.14%' },
    { pair: 'GBP → USD', delta: '+0.25%' },
  ];

  return (
    <View
      style={[
        styles.trendCard,
        { backgroundColor: colors.glass, borderColor: `${colors.accent}22` },
      ]}
    >
      <Text style={[styles.trendTitle, { color: colors.text }]}>Trending</Text>
      <View style={styles.trendList}>
        {trends.map((t) => (
          <View key={t.pair} style={styles.trendRow}>
            <Text style={[styles.trendPair, { color: colors.subtitle }]}>{t.pair}</Text>
            <Text
              style={[
                styles.trendDelta,
                { color: t.delta.startsWith('+') ? '#59b37a' : '#e06464' },
              ]}
            >
              {t.delta}
            </Text>
          </View>
        ))}
      </View>
    </View>
  );
}

/* ---------- Custom Button ---------- */
function CustomButton({
  title,
  subtitle,
  emoji,
  onPress,
  colors,
}: {
  title: string;
  subtitle?: string;
  emoji?: string;
  onPress: () => void;
  colors: any;
}) {
  const scale = useRef(new Animated.Value(1)).current;

  const onPressIn = () => {
    Animated.spring(scale, { toValue: 0.97, useNativeDriver: true, speed: 20, bounciness: 6 });
  };
  const onPressOut = () => {
    Animated.spring(scale, { toValue: 1, useNativeDriver: true, speed: 20, bounciness: 6 });
  };

  return (
    <Animated.View style={{ transform: [{ scale }], marginVertical: 6 }}>
      <Pressable
        onPress={onPress}
        onPressIn={onPressIn}
        onPressOut={onPressOut}
        android_ripple={{ color: colors.pressed }}
        style={({ pressed }) => [
          styles.button,
          {
            backgroundColor: pressed ? colors.pressed : colors.button,
            borderColor: `${colors.accent}33`,
            shadowColor: colors.accent,
          },
        ]}
      >
        <View style={[styles.buttonLeft, { backgroundColor: `${colors.accent}20` }]}>
          <Text style={styles.buttonEmoji}>{emoji}</Text>
        </View>
        <View style={styles.buttonRight}>
          <Text style={[styles.buttonTitle, { color: colors.text }]}>{title}</Text>
          {subtitle ? <Text style={[styles.buttonSubtitle, { color: colors.subtitle }]}>{subtitle}</Text> : null}
        </View>
        <View style={styles.chevBox}>
          <Text style={[styles.chev, { color: colors.accent }]}>›</Text>
        </View>
      </Pressable>
    </Animated.View>
  );
}

/* ---------- Styles ---------- */
const styles = StyleSheet.create({
  safe: { flex: 1 },
  container: { paddingTop: 30, paddingBottom: 60, alignItems: 'center' },
  card: {
    width: BUTTON_WIDTH,
    borderRadius: 16,
    paddingVertical: 12,
    paddingHorizontal: 12,
    shadowOpacity: 0.12,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 8 },
    elevation: 8,
    marginBottom: 18,
  },
  trendCard: { width: '100%', borderRadius: 12, padding: 12, borderWidth: 1, marginBottom: 12 },
  trendTitle: { fontSize: 13, fontWeight: '800', marginBottom: 8 },
  trendList: { flexDirection: 'column' },
  trendRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 6 },
  trendPair: { fontSize: 14, fontWeight: '700' },
  trendDelta: { fontSize: 13, fontWeight: '800' },
  button: { flexDirection: 'row', alignItems: 'center', width: '100%', borderRadius: 10, paddingVertical: 14, paddingHorizontal: 12, marginVertical: 6, borderWidth: 1, overflow: 'hidden' },
  buttonLeft: { width: 52, height: 52, borderRadius: 12, justifyContent: 'center', alignItems: 'center', marginRight: 12, shadowOpacity: 0.08, shadowRadius: 8, shadowOffset: { width: 0, height: 4 } },
  buttonEmoji: { fontSize: 22 },
  buttonRight: { flex: 1 },
  buttonTitle: { fontSize: 16, fontWeight: '700' },
  buttonSubtitle: { fontSize: 12, marginTop: 4, fontWeight: '600' },
  chevBox: { width: 28, alignItems: 'center' },
  chev: { fontSize: 22, fontWeight: '700', transform: [{ rotate: '0deg' }], opacity: 0.95 },
  footer: { marginTop: 12, fontSize: 12, opacity: 0.9 },
});

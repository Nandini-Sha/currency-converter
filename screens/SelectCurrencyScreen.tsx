import AsyncStorage from '@react-native-async-storage/async-storage';
import { Picker } from '@react-native-picker/picker';
import React, { useRef, useState } from 'react';
import {
  ActivityIndicator,
  Animated,
  Dimensions,
  Keyboard,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from './ThemeContext';

const { width } = Dimensions.get('window');
const BOX_WIDTH = Math.min(380, Math.round(width * 0.92));

const API_KEY = "c0fa38553e8f9707ce9c12bda17367b6";

const currencyFlags: Record<string, string> = {
  USD: "🇺🇸",
  EUR: "🇪🇺",
  GBP: "🇬🇧",
  INR: "🇮🇳",
  JPY: "🇯🇵",
  CAD: "🇨🇦",
  AUD: "🇦🇺",
  CNY: "🇨🇳",
};

export default function SelectCurrencyScreen() {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  const [fromCurrency, setFromCurrency] = useState("USD");
  const [toCurrency, setToCurrency] = useState("INR");
  const [amount, setAmount] = useState("");
  const [converted, setConverted] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);

  const currencies = ["USD", "EUR", "GBP", "INR", "JPY", "CAD", "AUD", "CNY"];

  /* --- COLORS --- */
  const colors = {
    bg1: isDark ? "#0b0c0f" : "#fafafa",
    bg2: isDark ? "#121318" : "#ffffff",
    glass: isDark ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.04)",
    inputBg: isDark ? "#1c1e24" : "#f2f2f2",
    text: isDark ? "#ffffff" : "#000000",
    placeholder: isDark ? "#777" : "#777",
    accent: "#d1a700",
    border: isDark ? "#d1a70055" : "#d1a70055",
  };

  /* --- Animated Button --- */
  const scaleAnim = useRef(new Animated.Value(1)).current;

  const animatePress = (to: number) =>
    Animated.spring(scaleAnim, {
      toValue: to,
      useNativeDriver: true,
      speed: 25,
      bounciness: 6,
    }).start();

  /* --- Format numbers without losing precision --- */
  const formatNumber = (n: number) => {
    if (!isFinite(n)) return "—";
    const abs = Math.abs(n);
    if (abs >= 1) return Number(n.toFixed(2)).toLocaleString();
    const s = n.toPrecision(6);
    return s.replace(/(?:\.0+|(\.\d+?)0+)$/, "$1");
  };

  /* --- Convert Handler: (UNCHANGED LOGIC) --- */
  const handleConvert = async () => {
    Keyboard.dismiss();
    const numAmount = parseFloat(amount);

    if (isNaN(numAmount) || numAmount <= 0) {
      alert("Please enter a valid amount!");
      return;
    }

    setLoading(true);
    setConverted(null);

    try {
      const url = `https://api.currencylayer.com/convert?access_key=${API_KEY}&from=${fromCurrency}&to=${toCurrency}&amount=${numAmount}`;
      const response = await fetch(url);
      const data = await response.json();

      if (data?.success && typeof data.result !== "undefined") {
        const resultNum = Number(data.result);
        setConverted(resultNum);

        try {
          const prevHistory = JSON.parse(await AsyncStorage.getItem("conversionHistory") || "[]");
          const record = {
            id: Date.now().toString(),
            from: fromCurrency,
            to: toCurrency,
            amount: numAmount,
            result: resultNum,
            date: new Date().toLocaleString(),
          };
          await AsyncStorage.setItem("conversionHistory", JSON.stringify([...prevHistory, record]));
        } catch {}
      } else {
        alert("Conversion failed: " + (data?.error?.info || "Unknown error"));
      }
    } catch {
      alert("Error fetching conversion rate");
    } finally {
      setLoading(false);
    }
  };

  const disabled = loading || !amount || parseFloat(amount) <= 0;

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: colors.bg1 }]}>
      <StatusBar
        backgroundColor={colors.bg1}
        barStyle={isDark ? "light-content" : "dark-content"}
      />

      <ScrollView contentContainerStyle={styles.center} showsVerticalScrollIndicator={false}>
        
        {/* ----- HEADER BOX (Glass Premium Box) ----- */}
        <View style={[styles.headerGlass, { backgroundColor: colors.glass }]}>
          <Text style={[styles.headerTitle, { color: colors.text }]}>Currency Converter</Text>
          <Text style={[styles.headerSubtitle, { color: colors.placeholder }]}>
            Convert instantly with live exchange data.
          </Text>
        </View>

        {/* ----- MAIN CARD ----- */}
        <View style={[styles.card, { backgroundColor: colors.bg2, shadowColor: colors.accent }]}>
          {/* Amount */}
          <Text style={[styles.label, { color: colors.accent }]}>Amount</Text>
          <TextInput
            style={[
              styles.input,
              { backgroundColor: colors.inputBg, color: colors.text, borderColor: colors.border },
            ]}
            placeholder="Enter amount"
            placeholderTextColor={colors.placeholder}
            keyboardType="numeric"
            value={amount}
            onChangeText={setAmount}
          />

          {/* From */}
          <Text style={[styles.label, { color: colors.accent }]}>From</Text>
          <View style={[styles.pickerBox, { backgroundColor: colors.inputBg, borderColor: colors.border }]}>
            <Picker
              selectedValue={fromCurrency}
              onValueChange={(v) => setFromCurrency(v)}
              style={{ color: colors.text }}
              dropdownIconColor={colors.accent}
            >
              {currencies.map((c) => (
                <Picker.Item key={c} label={`${currencyFlags[c]}  ${c}`} value={c} />
              ))}
            </Picker>
          </View>

          {/* To */}
          <Text style={[styles.label, { color: colors.accent }]}>To</Text>
          <View style={[styles.pickerBox, { backgroundColor: colors.inputBg, borderColor: colors.border }]}>
            <Picker
              selectedValue={toCurrency}
              onValueChange={(v) => setToCurrency(v)}
              style={{ color: colors.text }}
              dropdownIconColor={colors.accent}
            >
              {currencies.map((c) => (
                <Picker.Item key={c} label={`${currencyFlags[c]}  ${c}`} value={c} />
              ))}
            </Picker>
          </View>

          {/* Convert Button */}
          <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
            <TouchableOpacity
              disabled={disabled}
              onPressIn={() => animatePress(0.95)}
              onPressOut={() => animatePress(1)}
              onPress={handleConvert}
              style={[
                styles.button,
                { backgroundColor: colors.accent, opacity: disabled ? 0.5 : 1 },
              ]}
            >
              {loading ? (
                <ActivityIndicator color="#000" />
              ) : (
                <Text style={styles.buttonText}>Convert</Text>
              )}
            </TouchableOpacity>
          </Animated.View>

          {/* Result */}
          {converted !== null && (
            <View style={[styles.result, { backgroundColor: colors.glass, borderColor: colors.border }]}>
              <Text style={[styles.resultText, { color: colors.accent }]}>
                {amount} {fromCurrency} = {formatNumber(converted)} {toCurrency}
              </Text>
            </View>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

/* -------------------------------------------------------- */
/* ----------------------- STYLES -------------------------- */
/* -------------------------------------------------------- */
const styles = StyleSheet.create({
  safe: { flex: 1 },
  center: { alignItems: "center", paddingVertical: 30 },
  
  headerGlass: {
    width: BOX_WIDTH,
    paddingVertical: 22,
    paddingHorizontal: 16,
    borderRadius: 16,
    marginBottom: 28,
    alignItems: "center",
    backdropFilter: "blur(12px)",
  },
  headerTitle: {
    fontSize: 26,
    fontWeight: "900",
  },
  headerSubtitle: { marginTop: 4, fontSize: 13, fontWeight: "600" },

  card: {
    width: BOX_WIDTH,
    borderRadius: 16,
    padding: 20,
    shadowOpacity: 0.15,
    shadowRadius: 15,
    elevation: 8,
  },

  label: { fontSize: 15, fontWeight: "700", marginTop: 10, marginBottom: 6 },

  input: {
    height: 50,
    borderRadius: 10,
    paddingHorizontal: 14,
    borderWidth: 1.2,
    fontSize: 16,
    marginBottom: 12,
  },

  pickerBox: {
    borderRadius: 10,
    borderWidth: 1.2,
    marginBottom: 12,
  },

  button: {
    marginTop: 16,
    height: 52,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
  },
  buttonText: { fontSize: 16, fontWeight: "800", color: "#000" },

  result: {
    marginTop: 20,
    padding: 16,
    borderRadius: 12,
    borderWidth: 1.2,
    alignItems: "center",
  },
  resultText: { fontSize: 18, fontWeight: "800" },
});

# 💱 Currency Converter App

A simple and modern **Currency Converter** app built with **React Native** and **Expo**. Convert currencies in real-time and track your conversion history locally.

---

## 🔧 Tech Stack

- **Frontend**: React Native, Expo  
- **Storage**: AsyncStorage (for conversion history)  
- **API**: ExchangeRate API (or any free currency API)  
- **Other Tools**: Axios, Expo Vector Icons  

---

## 🚀 Features

### 💵 Conversion
- Convert between multiple currencies in real-time  
- Enter amount and get live conversion rates  
- Swap currencies with one tap  

### 📜 History
- Stores past conversions locally  
- View or reuse previous conversions  

### 🎨 UI/UX
- Light and Dark theme support  
- Clean, responsive, and simple interface  

---
```
## 📁 Folder Structure
frontend/
├── assets/                  # Images, logos, icons
│   └── logo.jpeg
├── components/              # All reusable UI components
│   ├── ui/
│   │   ├── collapsible.tsx
│   │   ├── icon-symbol.ios.tsx
│   │   └── icon_symbol.tsx
│   ├── external-link.tsx
│   ├── haptic-tab.tsx
│   ├── hello-wave.tsx
│   ├── parallax-scroll-view.tsx
│   ├── themed-text.tsx
│   └── themed-view.tsx
├── constants/               # Theme/colors or other constants
│   └── theme.ts
├── hooks/                   # Custom React hooks
│   ├── use-color-scheme.ts
│   ├── use-color-scheme.web.ts
│   └── use-theme-color.ts
├── screens/                 # All screen components
│   ├── AboutScreen.tsx
│   ├── HistoryScreen.tsx
│   ├── HomeScreen.tsx
│   ├── RatesScreen.tsx
│   ├── SelectCurrencyScreen.tsx
│   ├── SettingScreen.tsx
│   ├── SplashScreen.tsx
│   └── ThemeContext.tsx
├── App.tsx                  # Entry point
├── app.json                 # Expo config
├── package.json
├── package-lock.json
├── tsconfig.json
├── eslint.config.js
└── README.md                # Project README
```
---

## 🛠️ Setup Instructions

1. Clone the repository:

```bash
git clone https://github.com/yourusername/currency-converter.git
cd currency-converter/frontend

npm install
# or
yarn install

expo start

## 🖼 Screenshots

| Home | Splash | Conversion | Live Rates |
|------|--------|------------|------------|
| ![Home](./UIUX/home.jpeg) | ![Splash](./UIUX/splash.jpeg) | ![Conversion](./UIUX/conversion.jpeg) | ![Live Rates](./UIUX/liveRat.jpege) |

| History | Settings | Settings (Theme Changed) | About |
|---------|---------|-------------------------|-------|
| ![History](UIUX/history.jpeg) | ![Settings](./UIUX/settings.jpeg) | ![Settings Theme Changed](./UIUX/settingafterthemechanged.jpeg) | ![About](./UIUX/about.jpeg) |

| Screens Overview |
|-----------------|
| ![Screens](./UIUX/screens.jpeg) |

## 📌 Future Enhancements

- Graphical conversion trends  
- Offline mode for cached rates  
- Push notifications for major currency changes  
- Multi-language support  

---

## 🧑‍💻 Author

- **Nandini** – [GitHub Profile](https://github.com/Nandini-Sha)

---

## 📄 License

This project is licensed under the [MIT License](LICENSE).

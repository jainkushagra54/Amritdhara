# Amritdhara — React Native Android app (BLE with ESP32)

## What is this
Amritdhara is an Android-only React Native app that connects to an ESP32 over BLE (Bluetooth Low Energy).  
It reads water-quality and environmental data from the ESP32 and displays:
- Live water parameters (pH, Turbidity, DO, Temperature)
- Battery percentage (with progress indicator)
- Overall river health score
- Active alerts and SOS option
- Sensor connection status and device info
- Quick actions for reporting waste and pairing devices

## Project structure
```
Amritdhara/
├─ App.js
├─ assets/
│  └─ sabarmati.jpg
├─ screens/
│  ├─ HomeScreen.js        // background image, translate control, volunteer inline form
│  ├─ SensorsScreen.js     // nodes list with pH/turbidity/battery/status
│  ├─ AlertsScreen.js      // severity-accented alerts list
│  ├─ DevicesScreen.js     // device status, Pair removed
│  └─ SettingsScreen.js    // notification & data sharing preferences
├─ package.json
├─ babel.config.js
├─ README.md
└─ (platform configs: android/, ios/, app.json/app.config.js if using Expo)
```

## Quick start (Android)
**Prereqs:**
- Node.js (LTS), npm or yarn  
- Java JDK, Android SDK, Android Studio  
- Physical Android device (required for BLE testing)

**Steps:**
1. Initialize or open the React Native project root named `Amritdhara`. If creating new:
   ```
   npx react-native init Amritdhara
   cd Amritdhara
   ```
   If you already have files, place `App.js`, `assets/`, `screens/`, `package.json`, and `babel.config.js` as shown above.

2. Install dependencies:
   ```
   npm install
   ```

3. Add BLE & related permissions (see **Android permissions** below) to:
   `android/app/src/main/AndroidManifest.xml`.

4. Run on a physical Android device:
   ```
   npx react-native run-android
   ```

> Note: For fast UI preview without BLE, you can use Expo / Snack, but BLE & native modules require native build (React Native CLI) and a physical device.

## ESP32 data format examples
- JSON (recommended for prototyping):  
  `{"ph":7.2,"turbidity":15,"do":6.8,"temp":28,"battery":82}`

- Compact key-value (smaller payload):  
  `ph:7.2;turb:15;do:6.8;temp:28;bat:82`

- Example including id & timestamp:  
  `{"id":"ESP001","ts":1690000000,"ph":7.2,"turbidity":15,"do":6.8,"temp":28,"battery":82}`

## BLE / GATT guidance (prototype expectations)
- App expects a BLE peripheral (ESP32) that **notifies** a telemetry characteristic periodically.  
- Use a custom service UUID and characteristic UUIDs for:
  - telemetry (Notify)
  - config (Write)
  - device info (Read)
  - ota (Write) — optional
- BLE MTU is limited by default. Use MTU negotiation and chunking or compact formats for efficiency.
- Use BLE bonding / LE Secure Connections for production security where available.

## Android permissions (add to `AndroidManifest.xml`)
For Android 12+ and BLE, include:
```xml
<uses-permission android:name="android.permission.ACCESS_FINE_LOCATION" />
<uses-permission android:name="android.permission.BLUETOOTH" />
<uses-permission android:name="android.permission.BLUETOOTH_ADMIN" />
<uses-permission android:name="android.permission.BLUETOOTH_SCAN" />
<uses-permission android:name="android.permission.BLUETOOTH_CONNECT" />
<!-- Optional if background scanning or long-running background tasks needed: -->
<uses-permission android:name="android.permission.ACCESS_BACKGROUND_LOCATION" />
```
Also request runtime permissions for location and Bluetooth scan/connect.

## Notes & recommendations
- Keep the `screens/` files named exactly as in the filetree so imports remain consistent with `App.js`.  
- The prototype uses UI-first patterns; replace mock providers (if present) with `react-native-ble-plx` when integrating real ESP32 devices.  
- Emulator BLE support is limited; test on an actual Android phone.  
- Keep `assets/sabarmati.jpg` in `assets/` and reference it from `App.js` or the screens via relative import:
  ```js
  import sabImage from './assets/sabarmati.jpg';
  ```
- If VS Code displays formatting issues, ensure the file is saved with **UTF-8 encoding** and the line endings are consistent (LF).
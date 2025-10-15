import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, ImageBackground, TextInput, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const STRINGS = {
  en: {
    title: 'Amritdhara',
    today: "Today's Averages",
    ph: 'pH: 7.3 ↑',
    do: 'DO: 6.5 mg/L (Good)',
    wl: 'Water Level: 3.2m',
    alert: '⚠️ Flood Alert: Upstream rise detected!',
    report: 'Report Waste',
    sos: 'SOS',
    volunteer_title: 'Volunteer for Cleanup',
    volunteer_desc: 'Join local drives to clean the Sabarmati riverfront.',
    volunteer_cta: 'Join Cleanup Drive',
    volunteer_form_title: 'Cleanup Drive Signup',
    name: 'Full Name',
    phone: 'Phone Number',
    date: 'Preferred Date (YYYY-MM-DD)',
    submit: 'Submit',
  },
  hi: {
    title: 'अमृतधारा',
    today: "आज का औसत",
    ph: "pH: 7.3 ↑",
    do: "घुलित ऑक्सीजन: 6.5 mg/L (अच्छा)",
    wl: "जल स्तर: 3.2m",
    alert: "⚠️ बाढ़ चेतावनी: अपस्ट्रीम में वृद्धि!",
    report: "कचरा रिपोर्ट करें",
    sos: "आपातकाल",
    volunteer_title: "सफाई के लिए स्वयंसेवा",
    volunteer_desc: "सबर्मती रिवरफ्रंट की सफाई ड्राइव में शामिल हों.",
    volunteer_cta: "क्लीनअप ड्राइव में शामिल हों",
    volunteer_form_title: "क्लीनअप ड्राइव पंजीकरण",
    name: "पूरा नाम",
    phone: "फ़ोन नंबर",
    date: "पसंदीदा तारीख (YYYY-MM-DD)",
    submit: "जमा करें",
  },
  gu: {
    title: 'અમૃતધારા',
    today: "આજના સરેરાશ",
    ph: "pH: 7.3 ↑",
    do: "ઘુલેલ ઓક્સિજન: 6.5 mg/L (સારું)",
    wl: "પાણીનું સ્તર: 3.2m",
    alert: "⚠️ પૂર ચેતવણી: ઉપરવાસમાં વધારો!",
    report: "કચરો જાણ કરો",
    sos: "એસ.ઓ.એસ.",
    volunteer_title: "સફાઈ માટે સ્વયંસેવક",
    volunteer_desc: "સબર્મતી રિવરફ્રન્ટ ક્લીનઅપ ડ્રાઈવમાં જોડાઓ.",
    volunteer_cta: "ક્લીનઅપ ડ્રાઈવમાં જોડાવો",
    volunteer_form_title: "ક્લીનઅપ ડ્રાઈવ નોંધણી",
    name: "પૂર્ણ નામ",
    phone: "ફોન નંબર",
    date: "પસંદની તારીખ (YYYY-MM-DD)",
    submit: "સબમિટ કરો",
  },
};

export default function HomeScreen() {
  const [lang, setLang] = useState('en');
  const [showVolunteerForm, setShowVolunteerForm] = useState(false);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState('');
  const t = STRINGS[lang];

  const cycleLang = () => setLang(prev => (prev === 'en' ? 'hi' : prev === 'hi' ? 'gu' : 'en'));

  const submitVolunteer = () => {
    if (!name || !phone || !date) {
      Alert.alert('Missing info', 'Please fill all fields.');
      return;
    }
    Alert.alert('Thank you', 'You are registered for the cleanup drive!');
    setName('');
    setPhone('');
    setDate('');
    setShowVolunteerForm(false);
  };

  return (
    <ImageBackground source={require('../assets/sabarmati.jpg')} style={{ flex: 1 }} resizeMode="cover">
      <View style={styles.overlay}>
        {/* Heading slightly lower, translate icon-only button (no text injection) */}
        <View style={styles.topBar}>
          <Text style={styles.brandHeading}>{t.title}</Text>
          <TouchableOpacity style={styles.translateBtn} onPress={cycleLang} accessibilityLabel="Translate language">
            <Ionicons name="language-outline" size={20} color="#0A84FF" />
          </TouchableOpacity>
        </View>

        <ScrollView contentContainerStyle={{ paddingBottom: 96 }}>
          <View style={styles.card}>
            <Text style={styles.cardTitle}>{t.today}</Text>
            <Text style={styles.metric}>{t.ph}</Text>
            <Text style={styles.metric}>{t.do}</Text>
            <Text style={styles.metric}>{t.wl}</Text>
          </View>

          <View style={styles.alertBanner}>
            <Text style={styles.alertText}>{t.alert}</Text>
          </View>

          <TouchableOpacity style={[styles.button, styles.primary]}>
            <Text style={styles.buttonText}>{t.report}</Text>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.button, styles.danger]}>
            <Text style={styles.buttonText}>{t.sos}</Text>
          </TouchableOpacity>

          <View style={styles.card}>
            <Text style={styles.cardTitle}>{t.volunteer_title}</Text>
            <Text style={styles.bodyText}>{t.volunteer_desc}</Text>
            {!showVolunteerForm ? (
              <TouchableOpacity style={[styles.button, styles.success]} onPress={() => setShowVolunteerForm(true)}>
                <Text style={styles.buttonText}>{t.volunteer_cta}</Text>
              </TouchableOpacity>
            ) : (
              <View style={{ marginTop: 8 }}>
                <Text style={[styles.cardTitle, { marginBottom: 6 }]}>{t.volunteer_form_title}</Text>
                <TextInput
                  style={styles.input}
                  placeholder={t.name.replace(/\[translate:|\]/g, '')}
                  value={name}
                  onChangeText={setName}
                />
                <TextInput
                  style={styles.input}
                  placeholder={t.phone.replace(/\[translate:|\]/g, '')}
                  value={phone}
                  keyboardType="phone-pad"
                  onChangeText={setPhone}
                />
                <TextInput
                  style={styles.input}
                  placeholder={t.date.replace(/\[translate:|\]/g, '')}
                  value={date}
                  onChangeText={setDate}
                />
                <TouchableOpacity style={[styles.button, styles.success]} onPress={submitVolunteer}>
                  <Text style={styles.buttonText}>{t.submit}</Text>
                </TouchableOpacity>
              </View>
            )}
          </View>
        </ScrollView>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.35)', paddingHorizontal: 16, paddingTop: 28 },
  topBar: {
    marginTop: 8,
    marginBottom: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  brandHeading: {
    fontSize: 28,
    fontWeight: '800',
    color: '#ffffff',
    letterSpacing: 0.5,
    textShadowColor: 'rgba(0,0,0,0.35)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 3,
  },
  translateBtn: {
    backgroundColor: '#ffffffdd',
    padding: 8,
    borderRadius: 16,
  },
  card: {
    backgroundColor: 'rgba(255,255,255,0.92)',
    padding: 16,
    borderRadius: 14,
    marginVertical: 10,
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 4,
  },
  cardTitle: { fontWeight: 'bold', fontSize: 18, marginBottom: 8, color: '#0A84FF' },
  metric: { fontSize: 16, color: '#003366', marginVertical: 2 },
  bodyText: { fontSize: 14, color: '#223', marginBottom: 8 },
  alertBanner: { backgroundColor: 'rgba(255,204,204,0.9)', padding: 10, borderRadius: 10, marginVertical: 10 },
  alertText: { color: '#990000', fontWeight: 'bold' },
  button: { padding: 14, borderRadius: 12, marginVertical: 6, alignItems: 'center' },
  primary: { backgroundColor: '#0A84FF' },
  success: { backgroundColor: '#34C759' },
  danger: { backgroundColor: '#FF3B30' },
  buttonText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  input: {
    backgroundColor: '#fff',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginVertical: 6,
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.08)',
  },
});

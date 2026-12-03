import { useState } from 'react';
import { SafeAreaView, View, Text, Pressable, ScrollView, StyleSheet } from 'react-native';
import { StatusBar } from 'expo-status-bar';

// Mock data only: no sensor or backend connection in this MVP.
const C = { navy: '#111C2D', blue: '#8EC8E8', teal: '#1F6E8C', green: '#22A96E', light: '#F3F5F8', gray: '#5B6B7C', white: '#FFFFFF' };

const sweat = [
  { name: 'Sodium + potassium', value: '1,240 mg', note: 'Electrolytes to put back' },
  { name: 'Lactate', value: 'High', note: 'How hard your muscles worked' },
  { name: 'Cortisol', value: 'Moderate', note: 'Stress the session put on your body' },
];

const sessions = [
  { day: 'Today', type: 'Run · 8.2 km', score: 72 },
  { day: 'Yesterday', type: 'Strength · 45 min', score: 64 },
  { day: 'Mon', type: 'Run · 5.0 km', score: 85 },
  { day: 'Sun', type: 'Rest', score: 91 },
];

function Logo({ dark }) {
  const color = dark ? C.white : C.navy;
  return (
    <View style={s.logo}>
      <Text style={[s.logoText, { color }]}>K</Text>
      <View style={[s.o, { borderColor: C.teal }]} />
      <View style={[s.o, { borderColor: C.green, borderLeftColor: '#DDE3EA' }]} />
      <Text style={[s.logoText, { color }]}>LDOWN</Text>
    </View>
  );
}

function Recovery() {
  return (
    <View style={[s.screen, { backgroundColor: C.navy }]}>
      <Logo dark />
      <Text style={s.heroWhite}>The workout's done.</Text>
      <Text style={s.heroGreen}>Recovery starts now.</Text>
      <View style={s.ringWrap}>
        <View style={s.ring}>
          <Text style={s.ringNum}>72</Text>
          <Text style={s.ringLabel}>Recovery score</Text>
        </View>
      </View>
      <View style={s.row}>
        <Stat label="Knee bend" value="118°" />
        <Stat label="Fatigue" value="Med" />
        <Stat label="Load" value="+12%" />
      </View>
      <Text style={s.tip}>Load is up 12% this week. An easy day tomorrow keeps you on track.</Text>
    </View>
  );
}

function Stat({ label, value }) {
  return (
    <View style={s.stat}>
      <Text style={s.statVal}>{value}</Text>
      <Text style={s.statLabel}>{label}</Text>
    </View>
  );
}

function Sweat() {
  return (
    <View style={[s.screen, { backgroundColor: C.light }]}>
      <Logo />
      <Text style={s.heroNavy}>What's in your sweat?</Text>
      {sweat.map((m) => (
        <View key={m.name} style={s.card}>
          <View style={{ flex: 1 }}>
            <Text style={s.cardTitle}>{m.name}</Text>
            <Text style={s.cardNote}>{m.note}</Text>
          </View>
          <Text style={s.cardValue}>{m.value}</Text>
        </View>
      ))}
      <Text style={[s.tip, { color: C.teal }]}>KOOLDOWN reads all of it.</Text>
    </View>
  );
}

function History() {
  return (
    <View style={[s.screen, { backgroundColor: C.light }]}>
      <Logo />
      <Text style={s.heroNavy}>This week</Text>
      {sessions.map((x) => (
        <View key={x.day} style={s.card}>
          <View style={{ flex: 1 }}>
            <Text style={s.cardTitle}>{x.day}</Text>
            <Text style={s.cardNote}>{x.type}</Text>
          </View>
          <View style={[s.bar, { width: x.score }]} />
          <Text style={s.cardValue}>{x.score}</Text>
        </View>
      ))}
    </View>
  );
}

const tabs = { Recovery, Sweat, History };

export default function App() {
  const [tab, setTab] = useState('Recovery');
  const Screen = tabs[tab];
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: C.navy }}>
      <StatusBar style="light" />
      <ScrollView contentContainerStyle={{ flexGrow: 1 }}><Screen /></ScrollView>
      <View style={s.tabs}>
        {Object.keys(tabs).map((t) => (
          <Pressable key={t} onPress={() => setTab(t)} style={s.tab}>
            <Text style={[s.tabText, tab === t && { color: C.green }]}>{t}</Text>
          </Pressable>
        ))}
      </View>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  screen: { flex: 1, padding: 24, gap: 14 },
  logo: { flexDirection: 'row', alignItems: 'center', gap: 2, marginBottom: 12 },
  logoText: { fontSize: 18, fontWeight: '900', letterSpacing: 1 },
  o: { width: 16, height: 16, borderRadius: 8, borderWidth: 3 },
  heroWhite: { color: C.white, fontSize: 30, fontWeight: '800' },
  heroGreen: { color: C.green, fontSize: 30, fontWeight: '800', marginTop: -10 },
  heroNavy: { color: C.navy, fontSize: 30, fontWeight: '800', marginBottom: 6 },
  ringWrap: { alignItems: 'center', marginVertical: 16 },
  ring: { width: 190, height: 190, borderRadius: 95, borderWidth: 14, borderColor: C.green, borderTopColor: C.blue, alignItems: 'center', justifyContent: 'center' },
  ringNum: { color: C.white, fontSize: 52, fontWeight: '800' },
  ringLabel: { color: C.blue, fontSize: 13 },
  row: { flexDirection: 'row', gap: 10 },
  stat: { flex: 1, backgroundColor: '#1B2A40', borderRadius: 14, padding: 14, alignItems: 'center' },
  statVal: { color: C.white, fontSize: 22, fontWeight: '800' },
  statLabel: { color: C.blue, fontSize: 12, marginTop: 4 },
  tip: { color: C.blue, fontSize: 14, marginTop: 8 },
  card: { flexDirection: 'row', alignItems: 'center', gap: 10, backgroundColor: C.white, borderRadius: 14, padding: 16, borderWidth: 1, borderColor: '#E2E7EE' },
  cardTitle: { color: C.navy, fontSize: 16, fontWeight: '800' },
  cardNote: { color: C.gray, fontSize: 13, marginTop: 2 },
  cardValue: { color: C.teal, fontSize: 16, fontWeight: '800' },
  bar: { height: 8, borderRadius: 4, backgroundColor: C.green },
  tabs: { flexDirection: 'row', backgroundColor: C.navy, borderTopWidth: 1, borderTopColor: '#24344C' },
  tab: { flex: 1, paddingVertical: 16, alignItems: 'center' },
  tabText: { color: C.blue, fontSize: 14, fontWeight: '700' },
});

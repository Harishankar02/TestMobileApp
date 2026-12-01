import { useRef, useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { Animated, Pressable, StyleSheet, Text, View } from 'react-native';

const JOKES = [
  "Why don't skeletons fight each other? They don't have the guts.",
  'I told my wife she was drawing her eyebrows too high. She looked surprised.',
  'Why did the scarecrow win an award? He was outstanding in his field.',
  "I'm reading a book about anti-gravity. It's impossible to put down.",
  'Why do programmers prefer dark mode? Because light attracts bugs.',
  "Parallel lines have so much in common. It's a shame they'll never meet.",
  'What do you call fake spaghetti? An impasta.',
  'Why did the phone wear glasses? It lost its contacts.',
  'I only know 25 letters of the alphabet. I don\'t know y.',
  'Why was the math book sad? It had too many problems.',
];

const EIGHT_BALL = [
  'It is certain 😎', 'Ask again later 🙄', 'Absolutely yes! 🎉', "Don't count on it 😬",
  'My sources say no 🕵️', 'Signs point to yes ✨', 'Better not tell you now 🤐', 'Outlook hazy, try chai first ☕',
];

const TRUTHS = [
  "What's the most embarrassing song on your playlist?",
  'Have you ever pretended to be busy to avoid someone?',
  "What's the weirdest food combo you secretly love?",
  'Who in this room would survive a zombie apocalypse the longest?',
];
const DARES = [
  'Talk like a robot for the next 2 minutes 🤖',
  'Do your best dance move for 10 seconds 💃',
  'Send a 🦆 emoji to the 3rd person in your chats',
  'Speak only in questions until your next turn ❓',
];

const pick = (list, prev) => {
  let next;
  do next = list[Math.floor(Math.random() * list.length)];
  while (list.length > 1 && next === prev);
  return next;
};

const TABS = [
  { key: 'joke', label: '😂 Jokes', color: '#FF7A59' },
  { key: 'ball', label: '🎱 8-Ball', color: '#6C5CE7' },
  { key: 'tod', label: '🎲 Truth/Dare', color: '#00B894' },
];

export default function App() {
  const [tab, setTab] = useState('joke');
  const [text, setText] = useState('Tap the button for some fun!');
  const [score, setScore] = useState(0);
  const bounce = useRef(new Animated.Value(1)).current;
  const color = TABS.find((t) => t.key === tab).color;

  const show = (value) => {
    setText(value);
    setScore((s) => s + 1);
    bounce.setValue(0.7);
    Animated.spring(bounce, { toValue: 1, friction: 3, useNativeDriver: true }).start();
  };

  const switchTab = (key) => {
    setTab(key);
    setText(key === 'ball' ? 'Ask a yes/no question, then shake!' : 'Tap the button for some fun!');
  };

  return (
    <View style={[styles.container, { backgroundColor: color }]}>
      <Text style={styles.title}>Fun Zone 🎉</Text>
      <Text style={styles.score}>Laughs served: {score}</Text>

      <View style={styles.tabs}>
        {TABS.map((t) => (
          <Pressable
            key={t.key}
            accessibilityRole="tab"
            accessibilityState={{ selected: tab === t.key }}
            onPress={() => switchTab(t.key)}
            style={[styles.tab, tab === t.key && styles.tabActive]}
          >
            <Text style={[styles.tabText, tab === t.key && { color }]}>{t.label}</Text>
          </Pressable>
        ))}
      </View>

      <Animated.View style={[styles.card, { transform: [{ scale: bounce }] }]}>
        <Text style={styles.cardText}>{text}</Text>
      </Animated.View>

      {tab === 'joke' && <Button label="Tell me a joke" onPress={() => show(pick(JOKES, text))} />}
      {tab === 'ball' && <Button label="Shake the 8-Ball" onPress={() => show(pick(EIGHT_BALL, text))} />}
      {tab === 'tod' && (
        <View style={styles.row}>
          <Button label="Truth" onPress={() => show(pick(TRUTHS, text))} />
          <Button label="Dare" onPress={() => show(pick(DARES, text))} />
        </View>
      )}
      <StatusBar style="light" />
    </View>
  );
}

function Button({ label, onPress }) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [styles.button, pressed && { opacity: 0.7 }]}
    >
      <Text style={styles.buttonText}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', paddingTop: 70, paddingHorizontal: 20 },
  title: { fontSize: 36, fontWeight: '800', color: '#fff' },
  score: { fontSize: 16, color: '#fff', opacity: 0.9, marginTop: 4 },
  tabs: { flexDirection: 'row', marginTop: 24, backgroundColor: 'rgba(255,255,255,0.25)', borderRadius: 24, padding: 4 },
  tab: { paddingVertical: 8, paddingHorizontal: 12, borderRadius: 20 },
  tabActive: { backgroundColor: '#fff' },
  tabText: { color: '#fff', fontWeight: '700' },
  card: {
    marginTop: 40, minHeight: 200, width: '100%', backgroundColor: '#fff', borderRadius: 24,
    padding: 24, justifyContent: 'center', elevation: 6,
    shadowColor: '#000', shadowOpacity: 0.2, shadowRadius: 12, shadowOffset: { width: 0, height: 6 },
  },
  cardText: { fontSize: 22, textAlign: 'center', color: '#2d3436', fontWeight: '600' },
  row: { flexDirection: 'row', gap: 12 },
  button: { marginTop: 32, backgroundColor: '#2d3436', paddingVertical: 16, paddingHorizontal: 28, borderRadius: 30 },
  buttonText: { color: '#fff', fontSize: 18, fontWeight: '700' },
});

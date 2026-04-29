import React, { useState, useRef, useCallback } from 'react';
import {
  View, Text, TextInput, TouchableOpacity, ScrollView,
  StyleSheet, Animated, Dimensions, StatusBar, SafeAreaView,
  KeyboardAvoidingView, Platform, Alert,
} from 'react-native';

const { width } = Dimensions.get('window');

const C = {
  bg:          '#0D1117',
  card:        '#161B22',
  surface:     '#21262D',
  border:      '#30363D',
  primary:     '#238636',
  primaryLight:'#2EA043',
  accent:      '#1F6FEB',
  danger:      '#DA3633',
  text:        '#E6EDF3',
  textMuted:   '#8B949E',
  textFaint:   '#484F58',
  gold:        '#F0B429',
  white:       '#FFFFFF',
};

const GORJETAS = [0, 5, 10, 15, 20];

function currency(val) {
  return `R$ ${Number(val).toFixed(2).replace('.', ',')}`;
}

function Avatar({ name, size = 38 }) {
  const initials = name.trim()
    ? name.trim().split(' ').map(w => w[0]).slice(0, 2).join('').toUpperCase()
    : '?';
  const hue = name.split('').reduce((acc, c) => acc + c.charCodeAt(0), 0) % 360;
  return (
    <View style={[styles.avatar, { width: size, height: size, borderRadius: size / 2, backgroundColor: `hsl(${hue}, 55%, 32%)` }]}>
      <Text style={[styles.avatarText, { fontSize: size * 0.38 }]}>{initials}</Text>
    </View>
  );
}

function AnimatedNumber({ value, style }) {
  const prev = useRef(value);
  const anim = useRef(new Animated.Value(1)).current;

  React.useEffect(() => {
    if (prev.current !== value) {
      Animated.sequence([
        Animated.timing(anim, { toValue: 0.7, duration: 80, useNativeDriver: true }),
        Animated.spring(anim, { toValue: 1, tension: 200, friction: 8, useNativeDriver: true }),
      ]).start();
      prev.current = value;
    }
  }, [value]);

  return (
    <Animated.Text style={[style, { transform: [{ scale: anim }] }]}>
      {value}
    </Animated.Text>
  );
}

// ─── Seção: valor da conta ────────────────────────────────────────────────────
function BillSection({ total, onChange }) {
  const [raw, setRaw] = useState('');

  const handleChange = (text) => {
    const clean = text.replace(/[^0-9]/g, '');
    setRaw(clean);
    onChange(clean ? parseFloat(clean) / 100 : 0);
  };

  const display = raw
    ? (parseFloat(raw) / 100).toFixed(2).replace('.', ',')
    : '';

  return (
    <View style={styles.section}>
      <Text style={styles.sectionLabel}>💳  Valor da Conta</Text>
      <View style={styles.billInputRow}>
        <Text style={styles.currencySymbol}>R$</Text>
        <TextInput
          style={styles.billInput}
          value={display}
          onChangeText={handleChange}
          keyboardType="numeric"
          placeholder="0,00"
          placeholderTextColor={C.textFaint}
          maxLength={12}
        />
      </View>
    </View>
  );
}

// ─── Seção: gorjeta ───────────────────────────────────────────────────────────
function TipSection({ tip, onChange }) {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionLabel}>🙏  Gorjeta</Text>
      <View style={styles.tipRow}>
        {GORJETAS.map(g => (
          <TouchableOpacity
            key={g}
            style={[styles.tipBtn, tip === g && styles.tipBtnActive]}
            onPress={() => onChange(g)}
            activeOpacity={0.75}
          >
            <Text style={[styles.tipBtnText, tip === g && styles.tipBtnTextActive]}>
              {g === 0 ? 'Sem' : `${g}%`}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

// ─── Seção: pessoas ───────────────────────────────────────────────────────────
function PeopleSection({ people, onAdd, onRemove, onChangeName }) {
  const [inputName, setInputName] = useState('');
  const inputRef = useRef(null);

  const add = () => {
    const name = inputName.trim() || `Pessoa ${people.length + 1}`;
    onAdd(name);
    setInputName('');
    inputRef.current?.focus();
  };

  return (
    <View style={styles.section}>
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionLabel}>👥  Pessoas</Text>
        <View style={styles.personCountBadge}>
          <Text style={styles.personCountText}>{people.length}</Text>
        </View>
      </View>

      <View style={styles.addPersonRow}>
        <TextInput
          ref={inputRef}
          style={styles.nameInput}
          value={inputName}
          onChangeText={setInputName}
          placeholder="Nome da pessoa..."
          placeholderTextColor={C.textFaint}
          onSubmitEditing={add}
          returnKeyType="done"
          maxLength={24}
        />
        <TouchableOpacity style={styles.addBtn} onPress={add} activeOpacity={0.8}>
          <Text style={styles.addBtnText}>+</Text>
        </TouchableOpacity>
      </View>

      {people.length === 0 && (
        <Text style={styles.emptyHint}>Adicione pelo menos uma pessoa ↑</Text>
      )}

      {people.map((p, i) => (
        <PersonRow key={p.id} person={p} index={i} onRemove={() => onRemove(p.id)} onChangeName={(n) => onChangeName(p.id, n)} />
      ))}
    </View>
  );
}

function PersonRow({ person, index, onRemove, onChangeName }) {
  const [editing, setEditing] = useState(false);
  const slideIn = useRef(new Animated.Value(0)).current;

  React.useEffect(() => {
    Animated.spring(slideIn, { toValue: 1, tension: 120, friction: 8, useNativeDriver: true }).start();
  }, []);

  return (
    <Animated.View style={[styles.personRow, {
      opacity: slideIn,
      transform: [{ translateX: slideIn.interpolate({ inputRange: [0, 1], outputRange: [40, 0] }) }]
    }]}>
      <Avatar name={person.name} />
      {editing ? (
        <TextInput
          style={styles.personNameInput}
          value={person.name}
          onChangeText={onChangeName}
          onBlur={() => setEditing(false)}
          autoFocus
          maxLength={24}
        />
      ) : (
        <TouchableOpacity onPress={() => setEditing(true)} style={{ flex: 1 }}>
          <Text style={styles.personName}>{person.name}</Text>
          <Text style={styles.personHint}>toque para editar</Text>
        </TouchableOpacity>
      )}
      <TouchableOpacity onPress={onRemove} style={styles.removeBtn} activeOpacity={0.75}>
        <Text style={styles.removeBtnText}>✕</Text>
      </TouchableOpacity>
    </Animated.View>
  );
}

// ─── Painel de resultado ───────────────────────────────────────────────────────
function ResultPanel({ total, tip, people }) {
  if (!total || people.length === 0) return null;

  const tipAmt    = total * (tip / 100);
  const grandTotal = total + tipAmt;
  const perPerson  = grandTotal / people.length;

  const scaleAnim = useRef(new Animated.Value(0.95)).current;
  React.useEffect(() => {
    Animated.spring(scaleAnim, { toValue: 1, tension: 100, friction: 7, useNativeDriver: true }).start();
  }, [total, tip, people.length]);

  return (
    <Animated.View style={[styles.resultPanel, { transform: [{ scale: scaleAnim }] }]}>
      <Text style={styles.resultTitle}>📊 Resultado</Text>

      <View style={styles.resultGrid}>
        <View style={styles.resultItem}>
          <Text style={styles.resultItemLabel}>Subtotal</Text>
          <Text style={styles.resultItemValue}>{currency(total)}</Text>
        </View>
        {tip > 0 && (
          <View style={styles.resultItem}>
            <Text style={styles.resultItemLabel}>Gorjeta ({tip}%)</Text>
            <Text style={[styles.resultItemValue, { color: C.gold }]}>{currency(tipAmt)}</Text>
          </View>
        )}
        <View style={[styles.resultItem, styles.resultItemTotal]}>
          <Text style={styles.resultTotalLabel}>Total</Text>
          <AnimatedNumber
            value={currency(grandTotal)}
            style={styles.resultTotalValue}
          />
        </View>
      </View>

      <View style={styles.divider} />

      <Text style={styles.perPersonLabel}>Por pessoa</Text>
      <AnimatedNumber
        value={currency(perPerson)}
        style={styles.perPersonValue}
      />

      <View style={styles.divider} />

      <Text style={styles.breakdownTitle}>Detalhamento</Text>
      {people.map((p, i) => (
        <View key={p.id} style={styles.breakdownRow}>
          <Avatar name={p.name} size={30} />
          <Text style={styles.breakdownName}>{p.name}</Text>
          <Text style={styles.breakdownValue}>{currency(perPerson)}</Text>
        </View>
      ))}
    </Animated.View>
  );
}

// ─── App principal ─────────────────────────────────────────────────────────────
let nextId = 1;
function makeId() { return nextId++; }

export default function App() {
  const [total, setTotal] = useState(0);
  const [tip, setTip]     = useState(10);
  const [people, setPeople] = useState([]);

  const addPerson = useCallback((name) => {
    setPeople(prev => [...prev, { id: makeId(), name }]);
  }, []);

  const removePerson = useCallback((id) => {
    setPeople(prev => prev.filter(p => p.id !== id));
  }, []);

  const changeName = useCallback((id, name) => {
    setPeople(prev => prev.map(p => p.id === id ? { ...p, name } : p));
  }, []);

  const reset = () => {
    Alert.alert('Resetar', 'Deseja limpar tudo?', [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Limpar', style: 'destructive', onPress: () => { setTotal(0); setTip(10); setPeople([]); } },
    ]);
  };

  return (
    <SafeAreaView style={styles.root}>
      <StatusBar barStyle="light-content" backgroundColor={C.bg} />
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={20}
      >
        <ScrollView
          style={{ flex: 1 }}
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* Header */}
          <View style={styles.appHeader}>
            <View>
              <Text style={styles.appTitle}>Racha 💸</Text>
              <Text style={styles.appSubtitle}>Divide conta entre amigos</Text>
            </View>
            <TouchableOpacity onPress={reset} style={styles.resetBtn} activeOpacity={0.75}>
              <Text style={styles.resetBtnText}>Limpar</Text>
            </TouchableOpacity>
          </View>

          <BillSection total={total} onChange={setTotal} />
          <TipSection tip={tip} onChange={setTip} />
          <PeopleSection
            people={people}
            onAdd={addPerson}
            onRemove={removePerson}
            onChangeName={changeName}
          />
          <ResultPanel total={total} tip={tip} people={people} />

          <View style={{ height: 40 }} />
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

// ─── Estilos ───────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: C.bg },
  scrollContent: { paddingHorizontal: 18, paddingTop: 16, gap: 16 },

  appHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 4,
  },
  appTitle: { fontSize: 32, fontWeight: '900', color: C.text, letterSpacing: -0.5 },
  appSubtitle: { fontSize: 13, color: C.textMuted, marginTop: 2 },
  resetBtn: {
    backgroundColor: C.surface,
    borderRadius: 10,
    paddingVertical: 7,
    paddingHorizontal: 14,
    borderWidth: 1,
    borderColor: C.border,
  },
  resetBtnText: { fontSize: 13, color: C.textMuted, fontWeight: '600' },

  section: {
    backgroundColor: C.card,
    borderRadius: 18,
    padding: 18,
    borderWidth: 1,
    borderColor: C.border,
    gap: 14,
  },
  sectionHeader: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  sectionLabel: { fontSize: 14, fontWeight: '700', color: C.textMuted, letterSpacing: 0.3 },

  // BILL
  billInputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: C.surface,
    borderRadius: 14,
    paddingHorizontal: 18,
    borderWidth: 1,
    borderColor: C.border,
  },
  currencySymbol: { fontSize: 22, fontWeight: '700', color: C.textMuted, marginRight: 8 },
  billInput: {
    flex: 1,
    fontSize: 36,
    fontWeight: '800',
    color: C.text,
    paddingVertical: 14,
    letterSpacing: -0.5,
  },

  // TIP
  tipRow: { flexDirection: 'row', gap: 8 },
  tipBtn: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: C.border,
    backgroundColor: C.surface,
    alignItems: 'center',
  },
  tipBtnActive: {
    backgroundColor: C.primary,
    borderColor: C.primaryLight,
  },
  tipBtnText: { fontSize: 13, fontWeight: '700', color: C.textMuted },
  tipBtnTextActive: { color: '#fff' },

  // PEOPLE
  personCountBadge: {
    backgroundColor: C.accent,
    borderRadius: 12,
    minWidth: 24,
    height: 24,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 8,
  },
  personCountText: { fontSize: 12, fontWeight: '800', color: '#fff' },

  addPersonRow: { flexDirection: 'row', gap: 10 },
  nameInput: {
    flex: 1,
    backgroundColor: C.surface,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 15,
    color: C.text,
    borderWidth: 1,
    borderColor: C.border,
  },
  addBtn: {
    width: 46,
    height: 46,
    borderRadius: 12,
    backgroundColor: C.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addBtnText: { fontSize: 24, fontWeight: '700', color: '#fff', lineHeight: 28 },
  emptyHint: { fontSize: 13, color: C.textFaint, textAlign: 'center', paddingVertical: 8 },

  personRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: C.surface,
    borderRadius: 14,
    padding: 12,
    borderWidth: 1,
    borderColor: C.border,
  },
  avatar: { alignItems: 'center', justifyContent: 'center' },
  avatarText: { color: '#fff', fontWeight: '800' },
  personName: { fontSize: 15, fontWeight: '700', color: C.text },
  personHint: { fontSize: 10, color: C.textFaint, marginTop: 1 },
  personNameInput: {
    flex: 1,
    fontSize: 15,
    fontWeight: '700',
    color: C.text,
    borderBottomWidth: 1,
    borderBottomColor: C.accent,
    paddingVertical: 2,
  },
  removeBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: C.bg,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: C.border,
  },
  removeBtnText: { fontSize: 13, color: C.danger, fontWeight: '700' },

  // RESULT PANEL
  resultPanel: {
    backgroundColor: C.card,
    borderRadius: 22,
    padding: 22,
    borderWidth: 1,
    borderColor: C.primaryLight,
    gap: 12,
    shadowColor: C.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 16,
    elevation: 8,
  },
  resultTitle: { fontSize: 15, fontWeight: '800', color: C.textMuted, letterSpacing: 0.3 },
  resultGrid: { gap: 10 },
  resultItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  resultItemTotal: {
    backgroundColor: C.surface,
    borderRadius: 12,
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderWidth: 1,
    borderColor: C.border,
  },
  resultItemLabel: { fontSize: 14, color: C.textMuted },
  resultItemValue: { fontSize: 16, fontWeight: '700', color: C.text },
  resultTotalLabel: { fontSize: 15, fontWeight: '700', color: C.text },
  resultTotalValue: { fontSize: 18, fontWeight: '900', color: C.primaryLight },

  divider: { height: 1, backgroundColor: C.border },

  perPersonLabel: { fontSize: 13, color: C.textMuted, textAlign: 'center' },
  perPersonValue: {
    fontSize: 48,
    fontWeight: '900',
    color: C.text,
    textAlign: 'center',
    letterSpacing: -1,
  },

  breakdownTitle: { fontSize: 13, fontWeight: '700', color: C.textMuted, marginBottom: 4 },
  breakdownRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingVertical: 7,
    borderBottomWidth: 1,
    borderBottomColor: C.border,
  },
  breakdownName: { flex: 1, fontSize: 14, fontWeight: '600', color: C.text },
  breakdownValue: { fontSize: 15, fontWeight: '800', color: C.primaryLight },
});

import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Image,
  StatusBar,
} from 'react-native';

import { useState, useEffect } from 'react';
import { cars } from '../data/Cars';
import { COLORS } from '../styles/colors';

// Ofertas: pega 5 carros aleatórios com desconto
const DEALS = cars.slice(0, 5).map((car, i) => ({
  ...car,
  desconto: [15, 10, 20, 8, 12][i],
  precoOriginal: car.preco,
}));

// Calcula tempo restante até meia-noite
function getSecondsUntilMidnight() {
  const now  = new Date();
  const mid  = new Date();
  mid.setHours(24, 0, 0, 0);
  return Math.floor((mid - now) / 1000);
}

function pad(n) {
  return String(n).padStart(2, '0');
}

export default function DealsScreen({ navigation }) {
  const [seconds, setSeconds] = useState(getSecondsUntilMidnight());

  useEffect(() => {
    const interval = setInterval(() => {
      setSeconds(s => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const hh = pad(Math.floor(seconds / 3600));
  const mm = pad(Math.floor((seconds % 3600) / 60));
  const ss = pad(seconds % 60);

  function renderDeal({ item, index }) {
    return (
      <TouchableOpacity
        style={styles.card}
        activeOpacity={0.88}
        onPress={() => navigation.navigate('ProductDetail', { car: item })}
      >
        <Image source={{ uri: item.img }} style={styles.image} resizeMode="cover" />

        {/* Badge de desconto */}
        <View style={styles.discountBadge}>
          <Text style={styles.discountText}>-{item.desconto}%</Text>
        </View>

        {/* Posição */}
        <View style={styles.rankBadge}>
          <Text style={styles.rankText}>#{index + 1}</Text>
        </View>

        <View style={styles.info}>
          <Text style={styles.nome}>{item.nome}</Text>
          <Text style={styles.ano}>📅 {item.ano}</Text>

          <View style={styles.precoRow}>
            <View>
              <Text style={styles.precoOriginal}>{item.precoOriginal}</Text>
              <Text style={styles.preco}>{item.preco}</Text>
            </View>
            <View style={styles.savingBox}>
              <Text style={styles.savingLabel}>Economia</Text>
              <Text style={styles.savingValue}>🔥 {item.desconto}%</Text>
            </View>
          </View>

          <TouchableOpacity
            style={styles.btn}
            onPress={() => navigation.navigate('ProductDetail', { car: item })}
          >
            <Text style={styles.btnText}>Aproveitar oferta →</Text>
          </TouchableOpacity>
        </View>
      </TouchableOpacity>
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.DARK} />

      {/* Header escuro */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backBtn}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>

        <View style={styles.headerCenter}>
          <Text style={styles.headerLabel}>⚡ Ofertas do Dia</Text>
          <Text style={styles.headerSub}>Renova todo dia à meia-noite</Text>
        </View>
      </View>

      {/* Countdown */}
      <View style={styles.countdownCard}>
        <Text style={styles.countdownLabel}>⏳ Encerra em</Text>
        <View style={styles.timerRow}>
          {[hh, mm, ss].map((val, i) => (
            <View key={i} style={styles.timerGroup}>
              <View style={styles.timerBox}>
                <Text style={styles.timerValue}>{val}</Text>
              </View>
              <Text style={styles.timerLabel}>
                {['horas', 'min', 'seg'][i]}
              </Text>
              {i < 2 && <Text style={styles.timerSep}>:</Text>}
            </View>
          ))}
        </View>
      </View>

      {/* Info strip */}
      <View style={styles.infoStrip}>
        <Text style={styles.infoText}>🔥 {DEALS.length} ofertas exclusivas hoje</Text>
        <Text style={styles.infoText}>💳 Aceita financiamento</Text>
      </View>

      {/* Lista */}
      <FlatList
        data={DEALS}
        keyExtractor={item => item.id.toString()}
        renderItem={renderDeal}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.list}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.LIGHT,
  },

  header: {
    backgroundColor: COLORS.DARK,
    paddingTop: 52,
    paddingBottom: 20,
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },

  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: COLORS.DARK3,
    justifyContent: 'center',
    alignItems: 'center',
  },

  backIcon: {
    color: COLORS.WHITE,
    fontSize: 20,
    fontWeight: '700',
  },

  headerCenter: {
    flex: 1,
  },

  headerLabel: {
    color: COLORS.WHITE,
    fontSize: 22,
    fontWeight: '900',
  },

  headerSub: {
    color: COLORS.GRAY,
    fontSize: 13,
    marginTop: 2,
  },

  countdownCard: {
    backgroundColor: COLORS.ORANGE,
    marginHorizontal: 16,
    marginTop: -10,
    borderRadius: 20,
    padding: 20,
    alignItems: 'center',
    shadowColor: COLORS.ORANGE,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 16,
    elevation: 8,
    marginBottom: 16,
  },

  countdownLabel: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 12,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
  },

  timerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },

  timerGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },

  timerBox: {
    backgroundColor: 'rgba(0,0,0,0.2)',
    borderRadius: 12,
    width: 64,
    height: 64,
    justifyContent: 'center',
    alignItems: 'center',
  },

  timerValue: {
    color: COLORS.WHITE,
    fontSize: 28,
    fontWeight: '900',
    letterSpacing: -1,
  },

  timerLabel: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: 10,
    fontWeight: '600',
    position: 'absolute',
    bottom: -16,
    left: 0,
    right: 0,
    textAlign: 'center',
  },

  timerSep: {
    color: COLORS.WHITE,
    fontSize: 26,
    fontWeight: '900',
    marginBottom: 4,
  },

  infoStrip: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    marginBottom: 16,
  },

  infoText: {
    fontSize: 13,
    color: COLORS.GRAY,
    fontWeight: '600',
  },

  list: {
    paddingHorizontal: 16,
    paddingBottom: 24,
  },

  card: {
    backgroundColor: COLORS.WHITE,
    borderRadius: 20,
    marginBottom: 20,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.09,
    shadowRadius: 16,
    elevation: 5,
  },

  image: {
    width: '100%',
    height: 180,
  },

  discountBadge: {
    position: 'absolute',
    top: 14,
    left: 14,
    backgroundColor: COLORS.DANGER,
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 20,
  },

  discountText: {
    color: COLORS.WHITE,
    fontSize: 13,
    fontWeight: '900',
  },

  rankBadge: {
    position: 'absolute',
    top: 14,
    right: 14,
    backgroundColor: 'rgba(0,0,0,0.5)',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20,
  },

  rankText: {
    color: COLORS.WHITE,
    fontSize: 12,
    fontWeight: '800',
  },

  info: {
    padding: 16,
  },

  nome: {
    fontSize: 19,
    fontWeight: '800',
    color: COLORS.DARK,
    marginBottom: 4,
  },

  ano: {
    fontSize: 13,
    color: COLORS.GRAY,
    marginBottom: 14,
  },

  precoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },

  precoOriginal: {
    fontSize: 13,
    color: COLORS.GRAY,
    textDecorationLine: 'line-through',
    marginBottom: 2,
  },

  preco: {
    fontSize: 24,
    fontWeight: '900',
    color: COLORS.ORANGE,
  },

  savingBox: {
    backgroundColor: '#FFF0E6',
    borderRadius: 12,
    padding: 12,
    alignItems: 'center',
  },

  savingLabel: {
    fontSize: 10,
    color: COLORS.ORANGE,
    fontWeight: '700',
    textTransform: 'uppercase',
  },

  savingValue: {
    fontSize: 16,
    fontWeight: '900',
    color: COLORS.ORANGE,
    marginTop: 2,
  },

  btn: {
    backgroundColor: COLORS.ORANGE,
    borderRadius: 12,
    paddingVertical: 13,
    alignItems: 'center',
    shadowColor: COLORS.ORANGE,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.35,
    shadowRadius: 8,
    elevation: 4,
  },

  btnText: {
    color: COLORS.WHITE,
    fontWeight: '800',
    fontSize: 14,
  },
});
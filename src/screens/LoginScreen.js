import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  Image,
} from 'react-native';

import { COLORS } from '../styles/colors';

export default function LoginScreen({ navigation }) {
  function entrar() {
    navigation.replace('Main');
  }

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.DARK} />

      {/* Círculos decorativos */}
      <View style={styles.circle1} />
      <View style={styles.circle2} />

      {/* Conteúdo */}
      <View style={styles.content}>
        {/* Logo */}
        <View style={styles.logoWrapper}>
          <Text style={styles.logoIcon}>🏎️</Text>
        </View>

        <Text style={styles.logo}>LkMotors</Text>
        <Text style={styles.tagline}>O maior marketplace{'\n'}de carros do Brasil</Text>

        {/* Cards de destaque */}
        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>1.200+</Text>
            <Text style={styles.statLabel}>Veículos</Text>
          </View>
          <View style={[styles.statCard, styles.statCardOrange]}>
            <Text style={[styles.statValue, { color: COLORS.WHITE }]}>95%</Text>
            <Text style={[styles.statLabel, { color: COLORS.LIGHT }]}>Satisfação</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>5★</Text>
            <Text style={styles.statLabel}>Avaliação</Text>
          </View>
        </View>
      </View>

      {/* Rodapé com botão */}
      <View style={styles.footer}>
        <TouchableOpacity style={styles.button} onPress={entrar} activeOpacity={0.85}>
          <Text style={styles.buttonText}>Entrar agora →</Text>
        </TouchableOpacity>
        <Text style={styles.terms}>
          Ao entrar você concorda com nossos{' '}
          <Text style={styles.termsLink}>Termos de Uso</Text>
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.DARK,
    justifyContent: 'space-between',
    padding: 28,
    overflow: 'hidden',
  },

  circle1: {
    position: 'absolute',
    width: 320,
    height: 320,
    borderRadius: 160,
    backgroundColor: COLORS.ORANGE,
    opacity: 0.08,
    top: -100,
    right: -100,
  },

  circle2: {
    position: 'absolute',
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: COLORS.ORANGE,
    opacity: 0.06,
    bottom: 80,
    left: -60,
  },

  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  logoWrapper: {
    width: 88,
    height: 88,
    borderRadius: 28,
    backgroundColor: COLORS.ORANGE,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
    shadowColor: COLORS.ORANGE,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.5,
    shadowRadius: 20,
    elevation: 10,
  },

  logoIcon: {
    fontSize: 44,
  },

  logo: {
    color: COLORS.WHITE,
    fontSize: 42,
    fontWeight: '900',
    letterSpacing: -1,
    marginBottom: 12,
  },

  tagline: {
    color: COLORS.GRAY,
    fontSize: 17,
    textAlign: 'center',
    lineHeight: 26,
    marginBottom: 48,
  },

  statsRow: {
    flexDirection: 'row',
    gap: 12,
  },

  statCard: {
    flex: 1,
    backgroundColor: COLORS.DARK2,
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
  },

  statCardOrange: {
    backgroundColor: COLORS.ORANGE,
  },

  statValue: {
    color: COLORS.ORANGE,
    fontSize: 20,
    fontWeight: '900',
  },

  statLabel: {
    color: COLORS.GRAY,
    fontSize: 11,
    marginTop: 3,
    fontWeight: '600',
  },

  footer: {
    gap: 14,
  },

  button: {
    backgroundColor: COLORS.ORANGE,
    paddingVertical: 17,
    borderRadius: 16,
    alignItems: 'center',
    shadowColor: COLORS.ORANGE,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.45,
    shadowRadius: 14,
    elevation: 8,
  },

  buttonText: {
    color: COLORS.WHITE,
    fontWeight: '800',
    fontSize: 17,
    letterSpacing: 0.3,
  },

  terms: {
    color: COLORS.GRAY,
    textAlign: 'center',
    fontSize: 12,
  },

  termsLink: {
    color: COLORS.ORANGE_LIGHT,
    fontWeight: '600',
  },
});
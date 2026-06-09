import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';

import { COLORS } from '../styles/colors';

const MENU = [
  { icon: '🚗', label: 'Meus anúncios', badge: '3' },
  { icon: '❤️', label: 'Favoritos', badge: '7' },
  { icon: '📋', label: 'Histórico de visitas' },
  { icon: '💳', label: 'Pagamentos e financiamentos' },
  { icon: '⭐', label: 'Avaliações' },
];

export default function ProfileScreen() {
  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header do perfil */}
      <View style={styles.header}>
        <View style={styles.avatarWrapper}>
          <Text style={styles.avatarText}>JS</Text>
        </View>
        <Text style={styles.name}>João Silva</Text>
        <Text style={styles.email}>joao@email.com</Text>

        <TouchableOpacity style={styles.editBtn}>
          <Text style={styles.editBtnText}>Editar perfil</Text>
        </TouchableOpacity>
      </View>

      {/* Stats */}
      <View style={styles.statsRow}>
        {[
          { value: '3', label: 'Anúncios' },
          { value: '7', label: 'Favoritos' },
          { value: '4.8★', label: 'Avaliação' },
        ].map((s, i) => (
          <View key={i} style={styles.statCard}>
            <Text style={styles.statValue}>{s.value}</Text>
            <Text style={styles.statLabel}>{s.label}</Text>
          </View>
        ))}
      </View>

      {/* Menu */}
      <View style={styles.menu}>
        <Text style={styles.sectionTitle}>Minha conta</Text>
        {MENU.map((item, i) => (
          <TouchableOpacity key={i} style={styles.menuItem} activeOpacity={0.7}>
            <Text style={styles.menuIcon}>{item.icon}</Text>
            <Text style={styles.menuLabel}>{item.label}</Text>
            {item.badge && (
              <View style={styles.menuBadge}>
                <Text style={styles.menuBadgeText}>{item.badge}</Text>
              </View>
            )}
            <Text style={styles.menuArrow}>›</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Logout */}
      <TouchableOpacity style={styles.logoutBtn}>
        <Text style={styles.logoutText}>🚪 Sair da conta</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.LIGHT,
  },

  header: {
    alignItems: 'center',
    paddingTop: 40,
    paddingBottom: 28,
    backgroundColor: COLORS.WHITE,
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 12,
    elevation: 3,
    marginBottom: 20,
  },

  avatarWrapper: {
    width: 90,
    height: 90,
    borderRadius: 28,
    backgroundColor: COLORS.ORANGE,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 14,
    shadowColor: COLORS.ORANGE,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 6,
  },

  avatarText: {
    color: COLORS.WHITE,
    fontSize: 32,
    fontWeight: '900',
  },

  name: {
    fontSize: 22,
    fontWeight: '800',
    color: COLORS.DARK,
  },

  email: {
    fontSize: 14,
    color: COLORS.GRAY,
    marginTop: 4,
    marginBottom: 18,
  },

  editBtn: {
    backgroundColor: COLORS.LIGHT,
    paddingHorizontal: 24,
    paddingVertical: 10,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: COLORS.LIGHT2,
  },

  editBtnText: {
    fontWeight: '700',
    color: COLORS.DARK,
    fontSize: 14,
  },

  statsRow: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    gap: 10,
    marginBottom: 20,
  },

  statCard: {
    flex: 1,
    backgroundColor: COLORS.WHITE,
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },

  statValue: {
    fontSize: 20,
    fontWeight: '900',
    color: COLORS.ORANGE,
  },

  statLabel: {
    fontSize: 11,
    color: COLORS.GRAY,
    marginTop: 2,
    fontWeight: '600',
  },

  menu: {
    paddingHorizontal: 16,
    marginBottom: 20,
  },

  sectionTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.GRAY,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
    marginBottom: 12,
  },

  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.WHITE,
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 16,
    marginBottom: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 1,
  },

  menuIcon: {
    fontSize: 20,
    marginRight: 12,
  },

  menuLabel: {
    flex: 1,
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.DARK,
  },

  menuBadge: {
    backgroundColor: COLORS.ORANGE,
    width: 22,
    height: 22,
    borderRadius: 11,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
  },

  menuBadgeText: {
    color: COLORS.WHITE,
    fontSize: 11,
    fontWeight: '800',
  },

  menuArrow: {
    fontSize: 20,
    color: COLORS.GRAY_LIGHT,
    fontWeight: '300',
  },

  logoutBtn: {
    marginHorizontal: 16,
    marginBottom: 40,
    backgroundColor: COLORS.WHITE,
    borderRadius: 16,
    paddingVertical: 16,
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: COLORS.DANGER + '30',
  },

  logoutText: {
    color: COLORS.DANGER,
    fontWeight: '700',
    fontSize: 15,
  },
});
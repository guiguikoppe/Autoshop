import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Switch,
} from 'react-native';

import { useState } from 'react';
import { COLORS } from '../styles/colors';

export default function SettingsScreen() {
  const [notifs, setNotifs]         = useState(true);
  const [darkMode, setDarkMode]     = useState(false);
  const [location, setLocation]     = useState(true);
  const [newsletter, setNewsletter] = useState(false);

  const sections = [
    {
      title: 'Preferências',
      items: [
        {
          icon: '🔔',
          label: 'Notificações push',
          toggle: true,
          value: notifs,
          onChange: setNotifs,
        },
        {
          icon: '🌙',
          label: 'Modo escuro',
          toggle: true,
          value: darkMode,
          onChange: setDarkMode,
        },
        {
          icon: '📍',
          label: 'Localização',
          toggle: true,
          value: location,
          onChange: setLocation,
        },
        {
          icon: '📧',
          label: 'Newsletter',
          toggle: true,
          value: newsletter,
          onChange: setNewsletter,
        },
      ],
    },
    {
      title: 'Conta',
      items: [
        { icon: '🔒', label: 'Privacidade e segurança' },
        { icon: '🗂️', label: 'Gerenciar dados' },
        { icon: '🌐', label: 'Idioma' },
      ],
    },
    {
      title: 'Sobre',
      items: [
        { icon: '📄', label: 'Termos de Uso' },
        { icon: '🛡️', label: 'Política de Privacidade' },
        { icon: 'ℹ️', label: 'Versão 1.0.0', info: true },
      ],
    },
  ];

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <Text style={styles.pageTitle}>Configurações</Text>

      {sections.map((section, si) => (
        <View key={si} style={styles.section}>
          <Text style={styles.sectionTitle}>{section.title}</Text>
          <View style={styles.card}>
            {section.items.map((item, ii) => (
              <View key={ii}>
                <View style={styles.item}>
                  <Text style={styles.itemIcon}>{item.icon}</Text>
                  <Text style={[styles.itemLabel, item.info && styles.infoLabel]}>
                    {item.label}
                  </Text>
                  {item.toggle ? (
                    <Switch
                      value={item.value}
                      onValueChange={item.onChange}
                      trackColor={{ false: COLORS.LIGHT2, true: COLORS.ORANGE }}
                      thumbColor={COLORS.WHITE}
                    />
                  ) : item.info ? null : (
                    <Text style={styles.arrow}>›</Text>
                  )}
                </View>
                {ii < section.items.length - 1 && <View style={styles.divider} />}
              </View>
            ))}
          </View>
        </View>
      ))}

      <Text style={styles.footer}>LkMotors © 2024 · Todos os direitos reservados</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.LIGHT,
    paddingHorizontal: 16,
  },

  pageTitle: {
    fontSize: 28,
    fontWeight: '900',
    color: COLORS.DARK,
    marginTop: 20,
    marginBottom: 24,
  },

  section: {
    marginBottom: 24,
  },

  sectionTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.GRAY,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
    marginBottom: 10,
    marginLeft: 4,
  },

  card: {
    backgroundColor: COLORS.WHITE,
    borderRadius: 18,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },

  item: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 15,
  },

  itemIcon: {
    fontSize: 20,
    marginRight: 14,
  },

  itemLabel: {
    flex: 1,
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.DARK,
  },

  infoLabel: {
    color: COLORS.GRAY,
    fontWeight: '500',
  },

  arrow: {
    fontSize: 22,
    color: COLORS.GRAY_LIGHT,
  },

  divider: {
    height: 1,
    backgroundColor: COLORS.LIGHT,
    marginLeft: 54,
  },

  footer: {
    textAlign: 'center',
    color: COLORS.GRAY_LIGHT,
    fontSize: 12,
    marginBottom: 40,
    marginTop: 4,
  },
});
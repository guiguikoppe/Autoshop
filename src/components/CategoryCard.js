import {
  TouchableOpacity,
  Text,
  StyleSheet,
} from 'react-native';

import { useState } from 'react';
import { COLORS } from '../styles/colors';

const ICONS = {
  SUVs:       '🚙',
  Sedans:     '🚗',
  Picapes:    '🛻',
  Esportivos: '🏎️',
  Elétricos:  '⚡',
};

export default function CategoryCard({ category, onPress }) {
  const [active, setActive] = useState(false);

  function handlePress() {
    setActive(!active);
    onPress && onPress(category);
  }

  return (
    <TouchableOpacity
      style={[styles.card, active && styles.cardActive]}
      onPress={handlePress}
      activeOpacity={0.75}
    >
      <Text style={styles.icon}>
        {ICONS[category.label] || '🚘'}
      </Text>
      <Text style={[styles.text, active && styles.textActive]}>
        {category.label}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.WHITE,
    paddingHorizontal: 18,
    paddingVertical: 12,
    borderRadius: 14,
    marginRight: 10,
    gap: 6,
    shadowColor: COLORS.SHADOW,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 1,
    shadowRadius: 6,
    elevation: 2,
    borderWidth: 1.5,
    borderColor: 'transparent',
  },

  cardActive: {
    backgroundColor: COLORS.ORANGE,
    borderColor: COLORS.ORANGE_DARK,
    shadowColor: COLORS.ORANGE,
    shadowOpacity: 0.4,
  },

  icon: {
    fontSize: 16,
  },

  text: {
    fontWeight: '700',
    fontSize: 14,
    color: COLORS.DARK,
  },

  textActive: {
    color: COLORS.WHITE,
  },
});
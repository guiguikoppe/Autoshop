
import {
  View,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  Text,
} from 'react-native';

import { COLORS } from '../styles/colors';

export default function SearchBar({ value, onChangeText }) {
  return (
    <View style={styles.wrapper}>
      <View style={styles.container}>
        <Text style={styles.icon}>🔍</Text>
        <TextInput
          placeholder="Buscar marca, modelo..."
          placeholderTextColor={COLORS.GRAY}
          value={value}
          onChangeText={onChangeText}
          style={styles.input}
        />
        {value.length > 0 && (
          <TouchableOpacity onPress={() => onChangeText('')}>
            <Text style={styles.clear}>✕</Text>
          </TouchableOpacity>
        )}
      </View>

      <TouchableOpacity style={styles.filterBtn}>
        <Text style={styles.filterIcon}>⚙️</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    gap: 10,
  },

  container: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.WHITE,
    borderRadius: 14,
    paddingHorizontal: 14,
    height: 52,
    shadowColor: COLORS.SHADOW,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 1,
    shadowRadius: 8,
    elevation: 3,
  },

  icon: {
    fontSize: 16,
    marginRight: 8,
  },

  input: {
    flex: 1,
    fontSize: 15,
    color: COLORS.DARK,
  },

  clear: {
    fontSize: 14,
    color: COLORS.GRAY,
    paddingHorizontal: 4,
  },

  filterBtn: {
    width: 52,
    height: 52,
    borderRadius: 14,
    backgroundColor: COLORS.ORANGE,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: COLORS.ORANGE,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 5,
  },

  filterIcon: {
    fontSize: 20,
  },
});
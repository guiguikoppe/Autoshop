
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

import { COLORS } from '../styles/colors';

export default function CarCard({ car, onPress }) {
  return (
    <TouchableOpacity
      style={styles.card}
      onPress={onPress}
      activeOpacity={0.88}
    >
      {/* Imagem */}
      <View style={styles.imageWrapper}>
        <Image
          source={{ uri: car.img }}
          style={styles.image}
          resizeMode="cover"
        />
        {/* Badge de destaque */}
        <View style={styles.badge}>
          <Text style={styles.badgeText}>✦ Destaque</Text>
        </View>
        {/* Botão de favorito */}
        <TouchableOpacity style={styles.heart}>
          <Text style={styles.heartIcon}>♡</Text>
        </TouchableOpacity>
      </View>

      {/* Informações */}
      <View style={styles.info}>
        <View style={styles.row}>
          <Text style={styles.nome}>{car.nome}</Text>
        </View>

        <Text style={styles.ano}>📅 {car.ano}</Text>

        <View style={styles.footer}>
          <View>
            <Text style={styles.labelPreco}>Preço</Text>
            <Text style={styles.preco}>{car.preco}</Text>
          </View>
          {car.parcela && (
            <View style={styles.parcelaBox}>
              <Text style={styles.parcelaLabel}>ou {car.parcela}</Text>
            </View>
          )}
        </View>

        <TouchableOpacity style={styles.btn} onPress={onPress}>
          <Text style={styles.btnText}>Ver detalhes →</Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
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

  imageWrapper: {
    position: 'relative',
  },

  image: {
    width: '100%',
    height: 200,
  },

  badge: {
    position: 'absolute',
    top: 14,
    left: 14,
    backgroundColor: COLORS.ORANGE,
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 20,
  },

  badgeText: {
    color: COLORS.WHITE,
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.3,
  },

  heart: {
    position: 'absolute',
    top: 12,
    right: 14,
    backgroundColor: 'rgba(255,255,255,0.9)',
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },

  heartIcon: {
    fontSize: 18,
    color: COLORS.ORANGE,
  },

  info: {
    padding: 16,
  },

  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  nome: {
    fontSize: 19,
    fontWeight: '800',
    color: COLORS.DARK,
    flex: 1,
  },

  ano: {
    color: COLORS.GRAY,
    fontSize: 13,
    marginTop: 5,
    marginBottom: 12,
  },

  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    marginBottom: 14,
  },

  labelPreco: {
    fontSize: 11,
    color: COLORS.GRAY,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },

  preco: {
    fontSize: 22,
    fontWeight: '800',
    color: COLORS.ORANGE,
  },

  parcelaBox: {
    backgroundColor: COLORS.LIGHT,
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },

  parcelaLabel: {
    fontSize: 12,
    color: COLORS.GRAY,
    fontWeight: '600',
  },

  btn: {
    backgroundColor: COLORS.DARK,
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: 'center',
  },

  btnText: {
    color: COLORS.WHITE,
    fontWeight: '700',
    fontSize: 14,
    letterSpacing: 0.3,
  },
});
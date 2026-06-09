
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  StatusBar,
} from 'react-native';

import { COLORS } from '../styles/colors';

const SPECS = [
  { icon: '⚙️', label: 'Câmbio', value: 'Automático' },
  { icon: '⛽', label: 'Combustível', value: 'Flex' },
  { icon: '🛋️', label: 'Portas', value: '4 portas' },
  { icon: '🎨', label: 'Cor', value: 'Prata' },
];

export default function ProductDetailScreen({ route, navigation }) {
  const { car } = route.params;

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Imagem hero */}
        <View style={styles.imageWrapper}>
          <Image
            source={{ uri: car.img }}
            style={styles.image}
            resizeMode="cover"
          />
          {/* Overlay gradiente simulado */}
          <View style={styles.overlay} />

          {/* Botão voltar flutuante */}
          <TouchableOpacity
            style={styles.backBtn}
            onPress={() => navigation.goBack()}
          >
            <Text style={styles.backIcon}>←</Text>
          </TouchableOpacity>

          {/* Botão favorito */}
          <TouchableOpacity style={styles.favoriteBtn}>
            <Text style={styles.favIcon}>♡</Text>
          </TouchableOpacity>
        </View>

        {/* Conteúdo */}
        <View style={styles.content}>
          {/* Nome e ano */}
          <View style={styles.headerRow}>
            <View style={styles.badge}>
              <Text style={styles.badgeText}>✦ Destaque</Text>
            </View>
          </View>

          <Text style={styles.nome}>{car.nome}</Text>
          <Text style={styles.ano}>📅 {car.ano}</Text>

          {/* Preço */}
          <View style={styles.priceCard}>
            <View>
              <Text style={styles.priceLabel}>Preço de venda</Text>
              <Text style={styles.preco}>{car.preco}</Text>
            </View>
            {car.parcela && (
              <View style={styles.parcelaBox}>
                <Text style={styles.parcelaLabel}>ou</Text>
                <Text style={styles.parcela}>{car.parcela}</Text>
              </View>
            )}
          </View>

          {/* Especificações */}
          <Text style={styles.sectionTitle}>Especificações</Text>
          <View style={styles.specsGrid}>
            {SPECS.map((s, i) => (
              <View key={i} style={styles.specCard}>
                <Text style={styles.specIcon}>{s.icon}</Text>
                <Text style={styles.specValue}>{s.value}</Text>
                <Text style={styles.specLabel}>{s.label}</Text>
              </View>
            ))}
          </View>

          {/* Descrição */}
          <Text style={styles.sectionTitle}>Sobre o veículo</Text>
          <Text style={styles.desc}>
            Veículo em excelente estado de conservação, revisado e com todas as
            documentações em dia. Aceita financiamento e troca. Entre em contato
            para mais informações e agendar um test drive.
          </Text>

          {/* Vendedor */}
          <View style={styles.sellerCard}>
            <View style={styles.sellerAvatar}>
              <Text style={styles.sellerAvatarText}>LK</Text>
            </View>
            <View>
              <Text style={styles.sellerName}>LkMotors Oficial</Text>
              <Text style={styles.sellerInfo}>⭐ 4.9 · 320 vendas</Text>
            </View>
            <TouchableOpacity style={styles.sellerBtn}>
              <Text style={styles.sellerBtnText}>Chat</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>

      {/* CTA fixo no rodapé */}
      <View style={styles.cta}>
        <TouchableOpacity style={styles.ctaBtn}>
          <Text style={styles.ctaBtnText}>📞 Falar com vendedor</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.WHITE,
  },

  imageWrapper: {
    position: 'relative',
  },

  image: {
    width: '100%',
    height: 300,
  },

  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.25)',
  },

  backBtn: {
    position: 'absolute',
    top: 52,
    left: 20,
    width: 42,
    height: 42,
    borderRadius: 14,
    backgroundColor: 'rgba(255,255,255,0.9)',
    justifyContent: 'center',
    alignItems: 'center',
  },

  backIcon: {
    fontSize: 20,
    color: COLORS.DARK,
    fontWeight: '700',
  },

  favoriteBtn: {
    position: 'absolute',
    top: 52,
    right: 20,
    width: 42,
    height: 42,
    borderRadius: 14,
    backgroundColor: 'rgba(255,255,255,0.9)',
    justifyContent: 'center',
    alignItems: 'center',
  },

  favIcon: {
    fontSize: 20,
    color: COLORS.ORANGE,
  },

  content: {
    padding: 20,
    paddingBottom: 100,
  },

  headerRow: {
    flexDirection: 'row',
    marginBottom: 8,
  },

  badge: {
    backgroundColor: COLORS.LIGHT,
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 20,
  },

  badgeText: {
    color: COLORS.ORANGE,
    fontSize: 12,
    fontWeight: '700',
  },

  nome: {
    fontSize: 28,
    fontWeight: '900',
    color: COLORS.DARK,
    letterSpacing: -0.5,
    marginBottom: 6,
  },

  ano: {
    fontSize: 14,
    color: COLORS.GRAY,
    marginBottom: 20,
  },

  priceCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: COLORS.LIGHT,
    borderRadius: 16,
    padding: 18,
    marginBottom: 24,
  },

  priceLabel: {
    fontSize: 11,
    color: COLORS.GRAY,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 4,
  },

  preco: {
    fontSize: 26,
    fontWeight: '900',
    color: COLORS.ORANGE,
  },

  parcelaBox: {
    alignItems: 'flex-end',
  },

  parcelaLabel: {
    fontSize: 11,
    color: COLORS.GRAY,
  },

  parcela: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.DARK,
  },

  sectionTitle: {
    fontSize: 17,
    fontWeight: '800',
    color: COLORS.DARK,
    marginBottom: 14,
  },

  specsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginBottom: 24,
  },

  specCard: {
    width: '47%',
    backgroundColor: COLORS.LIGHT,
    borderRadius: 14,
    padding: 14,
    alignItems: 'flex-start',
  },

  specIcon: {
    fontSize: 20,
    marginBottom: 6,
  },

  specValue: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.DARK,
  },

  specLabel: {
    fontSize: 12,
    color: COLORS.GRAY,
    marginTop: 2,
  },

  desc: {
    fontSize: 14,
    color: COLORS.GRAY,
    lineHeight: 22,
    marginBottom: 24,
  },

  sellerCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.LIGHT,
    borderRadius: 16,
    padding: 14,
    gap: 12,
  },

  sellerAvatar: {
    width: 46,
    height: 46,
    borderRadius: 14,
    backgroundColor: COLORS.ORANGE,
    justifyContent: 'center',
    alignItems: 'center',
  },

  sellerAvatarText: {
    color: COLORS.WHITE,
    fontWeight: '900',
    fontSize: 16,
  },

  sellerName: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.DARK,
  },

  sellerInfo: {
    fontSize: 12,
    color: COLORS.GRAY,
    marginTop: 2,
  },

  sellerBtn: {
    marginLeft: 'auto',
    backgroundColor: COLORS.DARK,
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 12,
  },

  sellerBtnText: {
    color: COLORS.WHITE,
    fontWeight: '700',
    fontSize: 13,
  },

  cta: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: COLORS.WHITE,
    padding: 16,
    paddingBottom: 28,
    borderTopWidth: 1,
    borderTopColor: COLORS.LIGHT2,
  },

  ctaBtn: {
    backgroundColor: COLORS.ORANGE,
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: 'center',
    shadowColor: COLORS.ORANGE,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 8,
  },

  ctaBtnText: {
    color: COLORS.WHITE,
    fontWeight: '800',
    fontSize: 16,
  },
});
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Image,
  StatusBar,
  TextInput,
  ScrollView,
} from 'react-native';

import { useState, useMemo } from 'react';
import { motos } from '../data/Motos';
import { COLORS } from '../styles/colors';

const CATEGORIAS = ['Todas', 'Esportiva', 'Naked', 'Adventure', 'Custom', 'Trail'];

export default function MotosScreen({ navigation }) {
  const [search, setSearch]         = useState('');
  const [categoria, setCategoria]   = useState('Todas');

  const filtered = useMemo(() => {
    return motos.filter(m => {
      const matchSearch   = m.nome.toLowerCase().includes(search.toLowerCase());
      const matchCategoria = categoria === 'Todas' || m.categoria === categoria;
      return matchSearch && matchCategoria;
    });
  }, [search, categoria]);

  function renderMoto({ item }) {
    return (
      <TouchableOpacity
        style={styles.card}
        activeOpacity={0.88}
        onPress={() => navigation.navigate('ProductDetail', { car: item })}
      >
        <Image source={{ uri: item.img }} style={styles.image} resizeMode="cover" />

        {/* Categoria badge */}
        <View style={[
          styles.badge,
          item.categoria === 'Esportiva' && styles.badgeRed,
          item.categoria === 'Adventure' && styles.badgeGreen,
          item.categoria === 'Custom'    && styles.badgePurple,
        ]}>
          <Text style={styles.badgeText}>🏍️ {item.categoria}</Text>
        </View>

        <View style={styles.info}>
          <View style={styles.row}>
            <Text style={styles.nome}>{item.nome}</Text>
            <TouchableOpacity style={styles.heart}>
              <Text style={styles.heartText}>♡</Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.ano}>📅 {item.ano}</Text>

          {/* Cilindrada */}
          <View style={styles.specs}>
            <View style={styles.specPill}>
              <Text style={styles.specText}>🔧 {item.cilindrada}</Text>
            </View>
            <View style={styles.specPill}>
              <Text style={styles.specText}>⭐ Seminova</Text>
            </View>
          </View>

          <View style={styles.footer}>
            <View>
              <Text style={styles.precoLabel}>Valor</Text>
              <Text style={styles.preco}>{item.preco}</Text>
            </View>
            {item.parcela && (
              <View style={styles.parcelaBox}>
                <Text style={styles.parcelaText}>ou {item.parcela}</Text>
              </View>
            )}
          </View>

          <TouchableOpacity
            style={styles.btn}
            onPress={() => navigation.navigate('ProductDetail', { car: item })}
          >
            <Text style={styles.btnText}>Ver detalhes →</Text>
          </TouchableOpacity>
        </View>
      </TouchableOpacity>
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.LIGHT} />

      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.subtitle}>Marketplace</Text>
          <Text style={styles.title}>Motos 🏍️</Text>
        </View>
        <View style={styles.countBadge}>
          <Text style={styles.countText}>{filtered.length}</Text>
        </View>
      </View>

      {/* Busca */}
      <View style={styles.searchBox}>
        <Text style={styles.searchIcon}>🔍</Text>
        <TextInput
          placeholder="Buscar moto..."
          placeholderTextColor={COLORS.GRAY}
          value={search}
          onChangeText={setSearch}
          style={styles.searchInput}
        />
      </View>

      {/* Categorias horizontais */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.categoriasScroll}
        contentContainerStyle={{ gap: 8, paddingBottom: 4 }}
      >
        {CATEGORIAS.map(cat => (
          <TouchableOpacity
            key={cat}
            style={[styles.catBtn, categoria === cat && styles.catBtnActive]}
            onPress={() => setCategoria(cat)}
          >
            <Text style={[styles.catText, categoria === cat && styles.catTextActive]}>
              {cat}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Lista */}
      <FlatList
        data={filtered}
        keyExtractor={item => item.id.toString()}
        renderItem={renderMoto}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.emptyIcon}>🏍️</Text>
            <Text style={styles.emptyText}>Nenhuma moto encontrada</Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.LIGHT,
    paddingTop: 14,
    paddingHorizontal: 16,
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },

  subtitle: {
    fontSize: 12,
    color: COLORS.GRAY,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.8,
  },

  title: {
    fontSize: 28,
    fontWeight: '900',
    color: COLORS.DARK,
    letterSpacing: -0.5,
  },

  countBadge: {
    backgroundColor: COLORS.DARK,
    width: 46,
    height: 46,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },

  countText: {
    color: COLORS.WHITE,
    fontWeight: '800',
    fontSize: 18,
  },

  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.WHITE,
    borderRadius: 14,
    paddingHorizontal: 14,
    height: 52,
    marginBottom: 14,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.07,
    shadowRadius: 8,
    elevation: 2,
  },

  searchIcon: {
    fontSize: 16,
    marginRight: 8,
  },

  searchInput: {
    flex: 1,
    fontSize: 15,
    color: COLORS.DARK,
  },

  categoriasScroll: {
    flexGrow: 0,
    marginBottom: 16,
  },

  catBtn: {
    paddingHorizontal: 18,
    paddingVertical: 9,
    borderRadius: 12,
    backgroundColor: COLORS.WHITE,
    borderWidth: 1.5,
    borderColor: COLORS.LIGHT2,
  },

  catBtnActive: {
    backgroundColor: COLORS.ORANGE,
    borderColor: COLORS.ORANGE,
  },

  catText: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.GRAY,
  },

  catTextActive: {
    color: COLORS.WHITE,
  },

  list: {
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

  badgeRed: {
    backgroundColor: '#FF3B30',
  },

  badgeGreen: {
    backgroundColor: '#34C759',
  },

  badgePurple: {
    backgroundColor: '#AF52DE',
  },

  badgeText: {
    color: COLORS.WHITE,
    fontSize: 11,
    fontWeight: '700',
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
    fontSize: 18,
    fontWeight: '800',
    color: COLORS.DARK,
    flex: 1,
  },

  heart: {
    width: 34,
    height: 34,
    borderRadius: 10,
    backgroundColor: COLORS.LIGHT,
    justifyContent: 'center',
    alignItems: 'center',
  },

  heartText: {
    fontSize: 16,
    color: COLORS.ORANGE,
  },

  ano: {
    fontSize: 13,
    color: COLORS.GRAY,
    marginTop: 4,
    marginBottom: 10,
  },

  specs: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 12,
  },

  specPill: {
    backgroundColor: COLORS.LIGHT,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 10,
  },

  specText: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.DARK,
  },

  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    marginBottom: 14,
  },

  precoLabel: {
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

  parcelaText: {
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
  },

  empty: {
    alignItems: 'center',
    marginTop: 60,
  },

  emptyIcon: {
    fontSize: 52,
    marginBottom: 12,
  },

  emptyText: {
    fontSize: 16,
    color: COLORS.GRAY,
    fontWeight: '600',
  },
});
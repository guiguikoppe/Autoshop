import {
  View,
  Text,
  StyleSheet,
  FlatList,
  ScrollView,
  StatusBar,
  TouchableOpacity,
} from 'react-native';

import { useState, useMemo } from 'react';

import { cars } from '../data/Cars';
import { categories } from '../data/Categories';

import CarCard from '../components/CarCard';
import CategoryCard from '../components/CategoryCard';
import SearchBar from '../components/SearchBar';
import { COLORS } from '../styles/colors';

export default function HomeScreen({ navigation }) {
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState(null);

  const filtered = useMemo(() => {
    return cars.filter(c =>
      c.nome.toLowerCase().includes(search.toLowerCase())
    );
  }, [search]);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.LIGHT} />

      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Olá, bem-vindo 👋</Text>
          <Text style={styles.title}>LkMotors</Text>
        </View>
        <TouchableOpacity style={styles.notifBtn}>
          <Text style={styles.notifIcon}>🔔</Text>
          <View style={styles.notifDot} />
        </TouchableOpacity>
      </View>

      {/* Subtítulo */}
      <Text style={styles.subtitle}>
        {filtered.length} veículos disponíveis
      </Text>

      {/* Search */}
      <SearchBar value={search} onChangeText={setSearch} />

      {/* Categorias */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.categories}
        contentContainerStyle={{ paddingBottom: 4 }}
      >
        {categories.map((item) => (
          <CategoryCard
            key={item.id}
            category={item}
            onPress={(cat) =>
              setActiveCategory(activeCategory?.id === cat.id ? null : cat)
            }
          />
        ))}
      </ScrollView>

      {/* Lista de carros */}
      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id.toString()}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <CarCard
            car={item}
            onPress={() => navigation.navigate('ProductDetail', { car: item })}
          />
        )}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.emptyIcon}>🔍</Text>
            <Text style={styles.emptyText}>Nenhum veículo encontrado</Text>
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
    paddingTop: 12,
    paddingHorizontal: 16,
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },

  greeting: {
    fontSize: 13,
    color: COLORS.GRAY,
    fontWeight: '500',
  },

  title: {
    fontSize: 30,
    fontWeight: '900',
    color: COLORS.DARK,
    letterSpacing: -0.5,
  },

  notifBtn: {
    width: 46,
    height: 46,
    borderRadius: 14,
    backgroundColor: COLORS.WHITE,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 2,
  },

  notifIcon: {
    fontSize: 20,
  },

  notifDot: {
    position: 'absolute',
    top: 10,
    right: 10,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.ORANGE,
    borderWidth: 1.5,
    borderColor: COLORS.WHITE,
  },

  subtitle: {
    fontSize: 13,
    color: COLORS.GRAY,
    marginBottom: 16,
    marginTop: 4,
  },

  categories: {
    marginBottom: 16,
    flexGrow: 0,
  },

  list: {
    paddingBottom: 24,
  },

  empty: {
    alignItems: 'center',
    marginTop: 60,
  },

  emptyIcon: {
    fontSize: 48,
    marginBottom: 12,
  },

  emptyText: {
    fontSize: 16,
    color: COLORS.GRAY,
    fontWeight: '600',
  },
});
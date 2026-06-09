import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  StatusBar,
  TextInput,
} from 'react-native';

import { useState } from 'react';
import { COLORS } from '../styles/colors';

const CIDADES = [
  { id: 1, nome: 'São Paulo', estado: 'SP', anuncios: 347, icon: '🏙️' },
  { id: 2, nome: 'Rio de Janeiro', estado: 'RJ', anuncios: 213, icon: '🌊' },
  { id: 3, nome: 'Belo Horizonte', estado: 'MG', anuncios: 148, icon: '⛰️' },
  { id: 4, nome: 'Curitiba', estado: 'PR', anuncios: 122, icon: '🌲' },
  { id: 5, nome: 'Porto Alegre', estado: 'RS', anuncios: 98, icon: '🌾' },
  { id: 6, nome: 'Brasília', estado: 'DF', anuncios: 87, icon: '🏛️' },
  { id: 7, nome: 'Recife', estado: 'PE', anuncios: 73, icon: '🌴' },
  { id: 8, nome: 'Salvador', estado: 'BA', anuncios: 65, icon: '☀️' },
  { id: 9, nome: 'Fortaleza', estado: 'CE', anuncios: 59, icon: '🏖️' },
  { id: 10, nome: 'Manaus', estado: 'AM', anuncios: 41, icon: '🌿' },
];

const RAIOS = ['10 km', '25 km', '50 km', '100 km', '+ 100 km'];

export default function MapScreen({ navigation }) {
  const [search, setSearch]     = useState('');
  const [raio, setRaio]         = useState('25 km');
  const [selected, setSelected] = useState(null);

  const filtered = CIDADES.filter(c =>
    c.nome.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.DARK} />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backBtn}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <View style={styles.headerCenter}>
          <Text style={styles.headerTitle}>📍 Buscar por Local</Text>
          <Text style={styles.headerSub}>Encontre veículos perto de você</Text>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} style={styles.scroll}>

        {/* Mapa simulado */}
        <View style={styles.mapPlaceholder}>
          <View style={styles.mapOverlay}>
            <View style={styles.mapPin}>
              <Text style={styles.mapPinIcon}>📍</Text>
            </View>
            <Text style={styles.mapText}>Mapa interativo</Text>
            <Text style={styles.mapSub}>
              Ative sua localização para ver veículos próximos
            </Text>
            <TouchableOpacity style={styles.locationBtn}>
              <Text style={styles.locationBtnText}>📡 Usar minha localização</Text>
            </TouchableOpacity>
          </View>

          {/* Pontos decorativos no mapa */}
          {[
            { top: '20%', left: '30%' },
            { top: '45%', left: '60%' },
            { top: '65%', left: '25%' },
            { top: '30%', left: '70%' },
          ].map((pos, i) => (
            <View key={i} style={[styles.mapDot, pos]}>
              <Text style={styles.mapDotText}>{[3, 7, 2, 5][i]}</Text>
            </View>
          ))}
        </View>

        {/* Raio de busca */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Raio de busca</Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ gap: 8, paddingBottom: 4 }}
          >
            {RAIOS.map(r => (
              <TouchableOpacity
                key={r}
                style={[styles.raioBtn, raio === r && styles.raioBtnActive]}
                onPress={() => setRaio(r)}
              >
                <Text style={[styles.raioText, raio === r && styles.raioTextActive]}>
                  {r}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Busca por cidade */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Buscar cidade</Text>
          <View style={styles.searchBox}>
            <Text style={styles.searchIcon}>🔍</Text>
            <TextInput
              placeholder="Ex: São Paulo..."
              placeholderTextColor={COLORS.GRAY}
              value={search}
              onChangeText={setSearch}
              style={styles.searchInput}
            />
          </View>
        </View>

        {/* Cidades populares */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            {search ? 'Resultado' : 'Cidades populares'}
          </Text>

          {filtered.map(cidade => (
            <TouchableOpacity
              key={cidade.id}
              style={[
                styles.cidadeCard,
                selected?.id === cidade.id && styles.cidadeCardActive,
              ]}
              onPress={() => setSelected(cidade)}
              activeOpacity={0.8}
            >
              <Text style={styles.cidadeIcon}>{cidade.icon}</Text>

              <View style={styles.cidadeInfo}>
                <Text style={[
                  styles.cidadeNome,
                  selected?.id === cidade.id && styles.cidadeNomeActive,
                ]}>
                  {cidade.nome}
                </Text>
                <Text style={styles.cidadeEstado}>{cidade.estado}</Text>
              </View>

              <View style={[
                styles.cidadeBadge,
                selected?.id === cidade.id && styles.cidadeBadgeActive,
              ]}>
                <Text style={[
                  styles.cidadeBadgeText,
                  selected?.id === cidade.id && styles.cidadeBadgeTextActive,
                ]}>
                  {cidade.anuncios} veículos
                </Text>
              </View>

              {selected?.id === cidade.id && (
                <Text style={styles.check}>✓</Text>
              )}
            </TouchableOpacity>
          ))}
        </View>

        <View style={{ height: 30 }} />
      </ScrollView>

      {/* CTA fixo */}
      {selected && (
        <View style={styles.cta}>
          <View style={styles.ctaInfo}>
            <Text style={styles.ctaCity}>{selected.icon} {selected.nome}</Text>
            <Text style={styles.ctaCount}>{selected.anuncios} anúncios · {raio}</Text>
          </View>
          <TouchableOpacity
            style={styles.ctaBtn}
            onPress={() => navigation.goBack()}
          >
            <Text style={styles.ctaBtnText}>Buscar →</Text>
          </TouchableOpacity>
        </View>
      )}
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

  headerTitle: {
    color: COLORS.WHITE,
    fontSize: 22,
    fontWeight: '900',
  },

  headerSub: {
    color: COLORS.GRAY,
    fontSize: 13,
    marginTop: 2,
  },

  scroll: {
    flex: 1,
  },

  /* Mapa */
  mapPlaceholder: {
    height: 240,
    backgroundColor: '#1a2a3a',
    position: 'relative',
    overflow: 'hidden',
  },

  mapOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(15,20,30,0.7)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 2,
  },

  mapPin: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: COLORS.ORANGE,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
    shadowColor: COLORS.ORANGE,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.5,
    shadowRadius: 12,
    elevation: 8,
  },

  mapPinIcon: {
    fontSize: 26,
  },

  mapText: {
    color: COLORS.WHITE,
    fontSize: 18,
    fontWeight: '800',
    marginBottom: 6,
  },

  mapSub: {
    color: COLORS.GRAY,
    fontSize: 13,
    textAlign: 'center',
    paddingHorizontal: 40,
    marginBottom: 16,
  },

  locationBtn: {
    backgroundColor: COLORS.ORANGE,
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 14,
  },

  locationBtnText: {
    color: COLORS.WHITE,
    fontWeight: '700',
    fontSize: 14,
  },

  mapDot: {
    position: 'absolute',
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: COLORS.ORANGE,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1,
    shadowColor: COLORS.ORANGE,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.5,
    shadowRadius: 6,
    elevation: 4,
  },

  mapDotText: {
    color: COLORS.WHITE,
    fontSize: 11,
    fontWeight: '900',
  },

  /* Sections */
  section: {
    paddingHorizontal: 16,
    marginTop: 24,
  },

  sectionTitle: {
    fontSize: 13,
    fontWeight: '800',
    color: COLORS.DARK,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
    marginBottom: 12,
  },

  /* Raio */
  raioBtn: {
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 12,
    backgroundColor: COLORS.WHITE,
    borderWidth: 1.5,
    borderColor: COLORS.LIGHT2,
  },

  raioBtnActive: {
    backgroundColor: COLORS.DARK,
    borderColor: COLORS.DARK,
  },

  raioText: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.GRAY,
  },

  raioTextActive: {
    color: COLORS.WHITE,
  },

  /* Search */
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.WHITE,
    borderRadius: 14,
    paddingHorizontal: 14,
    height: 52,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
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

  /* Cidades */
  cidadeCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.WHITE,
    borderRadius: 16,
    padding: 14,
    marginBottom: 8,
    gap: 12,
    borderWidth: 1.5,
    borderColor: 'transparent',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 1,
  },

  cidadeCardActive: {
    borderColor: COLORS.ORANGE,
    backgroundColor: '#FFF8F3',
  },

  cidadeIcon: {
    fontSize: 24,
  },

  cidadeInfo: {
    flex: 1,
  },

  cidadeNome: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.DARK,
  },

  cidadeNomeActive: {
    color: COLORS.ORANGE,
  },

  cidadeEstado: {
    fontSize: 12,
    color: COLORS.GRAY,
    marginTop: 2,
  },

  cidadeBadge: {
    backgroundColor: COLORS.LIGHT,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 10,
  },

  cidadeBadgeActive: {
    backgroundColor: '#FFE8D6',
  },

  cidadeBadgeText: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.GRAY,
  },

  cidadeBadgeTextActive: {
    color: COLORS.ORANGE,
  },

  check: {
    fontSize: 18,
    color: COLORS.ORANGE,
    fontWeight: '900',
  },

  /* CTA */
  cta: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.WHITE,
    padding: 16,
    paddingBottom: 28,
    borderTopWidth: 1,
    borderTopColor: COLORS.LIGHT2,
    gap: 12,
  },

  ctaInfo: {
    flex: 1,
  },

  ctaCity: {
    fontSize: 15,
    fontWeight: '800',
    color: COLORS.DARK,
  },

  ctaCount: {
    fontSize: 12,
    color: COLORS.GRAY,
    marginTop: 2,
  },

  ctaBtn: {
    backgroundColor: COLORS.ORANGE,
    paddingHorizontal: 28,
    paddingVertical: 14,
    borderRadius: 14,
    shadowColor: COLORS.ORANGE,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.35,
    shadowRadius: 8,
    elevation: 5,
  },

  ctaBtnText: {
    color: COLORS.WHITE,
    fontWeight: '800',
    fontSize: 15,
  },
});
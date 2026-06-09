import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { View, StyleSheet } from 'react-native';

import HomeScreen    from '../screens/HomeScreen';
import TrucksScreen  from '../screens/TrucksScreen';
import MotosScreen   from '../screens/MotoScreen';
import ProfileScreen from '../screens/ProfileScreen';

import { COLORS } from '../styles/colors';

const Tab = createBottomTabNavigator();

const ICONS = {
  Home:     { active: 'home',        inactive: 'home-outline'        },
  Caminhões:{ active: 'bus',         inactive: 'bus-outline'          },
  Motos:    { active: 'bicycle',     inactive: 'bicycle-outline'      },
  Perfil:   { active: 'person',      inactive: 'person-outline'       },
};

export default function TabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,

        tabBarStyle: styles.tabBar,
        tabBarActiveTintColor:   COLORS.ORANGE,
        tabBarInactiveTintColor: COLORS.GRAY,
        tabBarLabelStyle: styles.tabLabel,

        tabBarIcon: ({ focused, color, size }) => {
          const icons = ICONS[route.name] ?? { active: 'ellipse', inactive: 'ellipse-outline' };
          const name  = focused ? icons.active : icons.inactive;

          return (
            <View style={[styles.iconWrapper, focused && styles.iconWrapperActive]}>
              <Ionicons name={name} size={22} color={color} />
            </View>
          );
        },
      })}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{ title: 'Carros' }}
      />

      <Tab.Screen
        name="Caminhões"
        component={TrucksScreen}
      />

      <Tab.Screen
        name="Motos"
        component={MotosScreen}
      />

      <Tab.Screen
        name="Perfil"
        component={ProfileScreen}
      />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: COLORS.WHITE,
    borderTopWidth: 0,
    height: 72,
    paddingBottom: 10,
    paddingTop: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.08,
    shadowRadius: 16,
    elevation: 16,
  },

  tabLabel: {
    fontSize: 11,
    fontWeight: '700',
    marginTop: 2,
  },

  iconWrapper: {
    width: 44,
    height: 32,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },

  iconWrapperActive: {
    backgroundColor: '#FFF0E6',
  },
});
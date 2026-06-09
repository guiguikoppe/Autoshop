import { createDrawerNavigator } from '@react-navigation/drawer';

import TabNavigator from './TabNavigator';
import SettingsScreen from '../screens/SettingsScreen';
import DealsScreen from '../screens/DealsScreen';
import MapScreen from '../screens/MapScreen';

const Drawer = createDrawerNavigator();

export default function DrawerNavigator() {
  return (
    <Drawer.Navigator>

      <Drawer.Screen
        name="Início"
        component={TabNavigator}
      />

      <Drawer.Screen
        name="Ofertas"
        component={DealsScreen}
      />

      <Drawer.Screen
        name="Mapa"
        component={MapScreen}
      />

      <Drawer.Screen
        name="Configurações"
        component={SettingsScreen}
      />

    </Drawer.Navigator>
  );
}
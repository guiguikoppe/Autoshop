import { createDrawerNavigator } from '@react-navigation/drawer';

import TabNavigator from './TabNavigator';
import SettingsScreen from '../screens/SettingsScreen';

const Drawer = createDrawerNavigator();

export default function DrawerNavigator() {
  return (
    <Drawer.Navigator>

      <Drawer.Screen
        name="Início"
        component={TabNavigator}
      />

      <Drawer.Screen
        name="Configurações"
        component={SettingsScreen}
      />

    </Drawer.Navigator>
  );
}
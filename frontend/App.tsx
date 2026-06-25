/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import Home from './src/screens/Home';
import MemeEditor from './src/screens/MemeEditor';
import VoiceMeme from './src/screens/VoiceMeme';
import ContextReader from './src/screens/ContextReader';

const Stack = createNativeStackNavigator();

function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen name="Home" component={Home} options={{ title: 'Accueil' }} />
        <Stack.Screen name="MemeEditor" component={MemeEditor} options={{ title: 'Générateur Image' }} />
        <Stack.Screen name="VoiceMeme" component={VoiceMeme} options={{ title: 'Générateur Audio' }} />
        <Stack.Screen name="ContextReader" component={ContextReader} options={{ title: 'Context Reader' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default App;
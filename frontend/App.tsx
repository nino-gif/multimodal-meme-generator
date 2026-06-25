/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import Home from './src/screens/Home';
import MemeEditor from './src/screens/MemeEditor';
import VoiceMeme from './src/screens/VoiceMeme';
import ContextReader from './src/screens/ContextReader';
import VoiceImage from './src/screens/VoiceImage';

const Tab = createBottomTabNavigator();

function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={{
          tabBarActiveTintColor: '#6200ee',
          headerStyle: { backgroundColor: '#6200ee' },
          headerTintColor: '#fff',
        }}
      >
        <Tab.Screen name="Home" component={Home} options={{ title: 'Accueil', tabBarLabel: '🏠 Home' }} />
        <Tab.Screen name="MemeEditor" component={MemeEditor} options={{ title: 'Image', tabBarLabel: '🖼️ Image' }} />
        <Tab.Screen name="VoiceMeme" component={VoiceMeme} options={{ title: 'Vocal', tabBarLabel: '🎤 Voice' }} />
        <Tab.Screen name="ContextReader" component={ContextReader} options={{ title: 'Texte', tabBarLabel: '💬 Texte' }} />
        <Tab.Screen 
  name="VoiceImage" 
  component={VoiceImage} 
  options={{ title: 'IA Draw', tabBarLabel: '🎨 Dessin' }} 
/>
      </Tab.Navigator>
    </NavigationContainer>
  );
}

export default App;
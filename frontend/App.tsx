/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import React from 'react';
import { SafeAreaView, StatusBar } from 'react-native';
import MemeEditor from './src/screens/MemeEditor'; // On importe notre nouvel écran

const App = () => {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <StatusBar barStyle="dark-content" />
      <MemeEditor />
    </SafeAreaView>
  );
};

export default App;
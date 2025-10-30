import React from 'react';
import { View, StyleSheet, SafeAreaView, StatusBar } from 'react-native';

import QuadContainer from '../components/QuadContainer'; 

/**
 * Componente principal que define la estructura 50/50 y la Sección Superior.
 */
const HomeScreen: React.FC = () => {
  return (
    <SafeAreaView style={styles.contenedorPrincipal}>
      <StatusBar barStyle="light-content" backgroundColor="#1ce8b5ff" /> 

     
      <View style={styles.seccionSuperior}>
   
        <View style={styles.elementoCentrado} />
      </View>

   
      <QuadContainer />
      
    </SafeAreaView>
  );
};



const styles = StyleSheet.create({
 
  contenedorPrincipal: {
    flex: 1, 
    padding: 10,
    backgroundColor: '#e21b1bff', 
  },
  

  seccionSuperior: {
    flex: 1, 
    backgroundColor: '#c905d0ff', 
    marginBottom: 10, 
    
  
    justifyContent: 'center', 
    alignItems: 'center',    
  },

 
  elementoCentrado: {
    width: 50,
    height: 50,
    backgroundColor: '#4a84a2ff', 
  },
});

export default HomeScreen;





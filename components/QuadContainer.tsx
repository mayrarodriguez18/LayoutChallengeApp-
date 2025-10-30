import React from 'react';
import { View, StyleSheet } from 'react-native';

/**


 */
const QuadContainer: React.FC = () => {
  return (
    
    <View style={styles.seccionInferior}>
      
      
      <View style={[styles.elementoEsquina, styles.arribaIzquierda]} />
      <View style={[styles.elementoEsquina, styles.arribaDerecha]} />
      <View style={[styles.elementoEsquina, styles.abajoIzquierda]} />
      <View style={[styles.elementoEsquina, styles.abajoDerecha]} />
      
    </View>
  );
};

const styles = StyleSheet.create({  
  seccionInferior: {
    flex: 1, 
    backgroundColor: '#145ea3ff', 
    position: 'relative', 
  },

 
  elementoEsquina: {
    width: 50,
    height: 50,
    backgroundColor: 'blue',
    position: 'absolute',
  },
  
  arribaIzquierda: { top: 0, left: 0 },
  arribaDerecha: { top: 0, right: 0 },
  abajoIzquierda: { bottom: 0, left: 0 },
  abajoDerecha: { bottom: 0, right: 0 },
});

export default QuadContainer;
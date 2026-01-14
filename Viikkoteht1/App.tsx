import React, { useState } from "react"; 
import { StyleSheet, Text, TextInput, View } from "react-native"; 
 
export default function App() { 
  const [age, setAge] = useState<string>("") 
  const ageAsNumber: number = !isNaN(Number(age)) === true ? Number(age) : 0 
  const minBPM: number = (220 - ageAsNumber) * 0.65
  const maxBPM: number = (220 - ageAsNumber) * 0.85
 
  return ( 
    <View style={styles.container}> 
      <Text style={styles.heading}>Heart Rate Limits Calculator</Text> 
      <Text style={styles.text}>Enter your age:</Text>
      <TextInput  
        placeholder="Age"  
        value={age}  
        onChangeText={setAge}  
      /> 
      <Text style={styles.text}>Lower limit: {minBPM.toFixed(2)} bpm </Text>
      <Text style={styles.text}>Upper limit: {maxBPM.toFixed(2)} bpm </Text> 
    </View> 
  ); 
} 
 
const styles = StyleSheet.create({ 
  container: { 
    flex: 1, 
    margin: 16 
  }, 
  heading: { 
    fontSize: 24, 
    marginTop: 32, 
    marginBottom: 16 
  }, 
  text: { 
    marginVertical: 16 
  } 
}); 
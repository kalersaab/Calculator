import React, {useState} from 'react';
import {View, Text, TextInput, TouchableOpacity, StyleSheet} from 'react-native';
import NativeCalculatorModule from './specs/NativeCalculatorModule';

export default function App() {
  const [a, setA] = useState('');
  const [b, setB] = useState('');
  const [result, setResult] = useState('');

  const getNums = () => ({
    x: parseFloat(a) || 0,
    y: parseFloat(b) || 0,
  });

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Calculator</Text>

      <TextInput
        style={styles.input}
        placeholder="Enter number A"
        keyboardType="numeric"
        value={a}
        onChangeText={setA}
      />

      <TextInput
        style={styles.input}
        placeholder="Enter number B"
        keyboardType="numeric"
        value={b}
        onChangeText={setB}
      />

      <View style={styles.row}>
        <TouchableOpacity
          style={styles.btn}
          onPress={() => {
            const {x, y} = getNums();
            setResult(String(NativeCalculatorModule.add(x, y)));
          }}>
          <Text style={styles.btnTxt}>+</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.btn}
          onPress={() => {
            const {x, y} = getNums();
            setResult(String(NativeCalculatorModule.subtract(x, y)));
          }}>
          <Text style={styles.btnTxt}>−</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.btn}
          onPress={() => {
            const {x, y} = getNums();
            setResult(String(NativeCalculatorModule.multiply(x, y)));
          }}>
          <Text style={styles.btnTxt}>×</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.btn}
          onPress={() => {
            const {x, y} = getNums();
            try {
              setResult(String(NativeCalculatorModule.division(x, y)));
            } catch (e:any) {
              setResult('Error: ' + e.message);
            }
          }}>
          <Text style={styles.btnTxt}>÷</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.result}>Result: {result}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {flex: 1, justifyContent: 'center', padding: 20},
  title: {fontSize: 22, fontWeight: 'bold', textAlign: 'center', marginBottom: 30},
  input: {
    borderWidth: 1,
    borderColor: '#777',
    padding: 10,
    marginVertical: 10,
    borderRadius: 8,
    fontSize: 18,
  },
  row: {flexDirection: 'row', justifyContent: 'space-between', marginTop: 20},
  btn: {
    backgroundColor: '#4A90E2',
    width: 60,
    height: 60,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  btnTxt: {fontSize: 28, color: '#fff', fontWeight: 'bold'},
  result: {fontSize: 26, textAlign: 'center', marginTop: 30},
});

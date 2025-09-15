import React, {useState} from 'react';
import {View, Text, TextInput, StyleSheet, TouchableOpacity} from 'react-native';
import Button from '../components/Button';
import Icon from 'react-native-vector-icons/Ionicons';

export default function LoginScreen({navigation}) {
  const [email, setEmail] = useState('');
  const [pass, setPass]   = useState('');

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Hello Again!</Text>
      <Text style={styles.subtitle}>Welcome back, you’ve been missed.</Text>

      <TextInput
        placeholder="Enter your email"
        value={email} onChangeText={setEmail}
        style={styles.input}
      />
      <TextInput
        placeholder="Password" secureTextEntry
        value={pass} onChangeText={setPass}
        style={styles.input}
      />

      <Button title="Login" onPress={() => navigation.replace('Tabs')} />

      <View style={styles.socialRow}>
        <Icon name="logo-google" size={24} color="#DB4437" />
        <Icon name="logo-apple"  size={24} color="#000" />
        <Icon name="logo-facebook" size={24} color="#1877F2" />
      </View>

      <TouchableOpacity onPress={() => navigation.navigate('Register')}>
        <Text style={styles.link}>Not a member? Register Now</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container:{flex:1, padding:24, backgroundColor:'#F8EDEA'},
  title:{fontSize:28, fontWeight:'700', marginTop:20, color:'#3a2a2a'},
  subtitle:{color:'#7b6666', marginBottom:20},
  input:{
    backgroundColor:'#fff', borderRadius:12, padding:14, marginBottom:14,
    borderColor:'#ead6d2', borderWidth:1
  },
  socialRow:{flexDirection:'row', justifyContent:'space-around', marginVertical:18},
  link:{textAlign:'center', color:'#b85c62', marginTop:8}
});

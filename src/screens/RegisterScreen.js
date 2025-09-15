import React, {useState} from 'react';
import {View, Text, TextInput, StyleSheet, TouchableOpacity} from 'react-native';
import Button from '../components/Button';

export default function RegisterScreen({navigation}) {
  const [form, setForm] = useState({name:'', email:'', pass:'', confirm:''});

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Join The Glow!</Text>

      <TextInput placeholder="Full Name" style={styles.input}
        value={form.name} onChangeText={(t)=>setForm({...form, name:t})} />
      <TextInput placeholder="Email Address" style={styles.input}
        value={form.email} onChangeText={(t)=>setForm({...form, email:t})} />
      <TextInput placeholder="Password" secureTextEntry style={styles.input}
        value={form.pass} onChangeText={(t)=>setForm({...form, pass:t})} />
      <TextInput placeholder="Confirm Password" secureTextEntry style={styles.input}
        value={form.confirm} onChangeText={(t)=>setForm({...form, confirm:t})} />

      <Button title="Create Account" onPress={() => navigation.replace('Tabs')} />

      <TouchableOpacity onPress={() => navigation.navigate('Login')}>
        <Text style={styles.link}>Already a member? Login</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container:{flex:1, padding:24, backgroundColor:'#F8EDEA'},
  title:{fontSize:26, fontWeight:'700', marginVertical:20, color:'#3a2a2a'},
  input:{backgroundColor:'#fff', borderRadius:12, padding:14, marginBottom:14, borderColor:'#ead6d2', borderWidth:1},
  link:{textAlign:'center', color:'#b85c62', marginTop:12}
});

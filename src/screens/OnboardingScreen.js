import React from 'react';
import {View, Text, ImageBackground, StyleSheet} from 'react-native';
import Button from '../components/Button';

export default function OnboardingScreen({navigation}) {
  return (
    <ImageBackground
      source={{uri:'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=1200'}}
      style={styles.bg}
      resizeMode="cover">
      <View style={styles.overlay}/>
      <View style={styles.content}>
        <Text style={styles.logo}>Vicora</Text>
        <Text style={styles.tagline}>Your Beauty, Delivered</Text>
        <Button title="Get Started" onPress={() => navigation.replace('Login')} style={{marginTop:16}} />
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  bg: {flex:1, justifyContent:'flex-end'},
  overlay:{...StyleSheet.absoluteFillObject, backgroundColor:'rgba(0,0,0,0.15)'},
  content:{padding:24},
  logo:{color:'#fff', fontSize:40, fontWeight:'700', textAlign:'center'},
  tagline:{color:'#fff', fontSize:16, textAlign:'center', marginTop:8},
});

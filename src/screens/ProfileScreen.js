import React from 'react';
import {View, Text, StyleSheet, FlatList} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';

const ITEMS = [
  {id:'1', title:'Address', icon:'location-outline'},
  {id:'2', title:'Order History', icon:'receipt-outline'},
  {id:'3', title:'Language', icon:'earth-outline'},
  {id:'4', title:'Notifications', icon:'notifications-outline'},
  {id:'5', title:'Contact Us', icon:'chatbubbles-outline'},
  {id:'6', title:'Privacy Policy', icon:'shield-checkmark-outline'},
  {id:'7', title:'Terms & Conditions', icon:'document-text-outline'},
  {id:'8', title:'Logout', icon:'log-out-outline'},
];

export default function ProfileScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Icon name="person-circle-outline" size={60} color="#b85c62" />
        <View style={{marginLeft:10}}>
          <Text style={styles.name}>Olivia</Text>
          <Text style={{color:'#7b6666'}}>olivia@example.com</Text>
        </View>
      </View>
      <FlatList
        data={ITEMS}
        keyExtractor={i=>i.id}
        renderItem={({item})=>(
          <View style={styles.row}>
            <Icon name={item.icon} size={22} color="#b85c62" />
            <Text style={styles.rowText}>{item.title}</Text>
            <Icon name="chevron-forward" size={20} color="#aaa" style={{marginLeft:'auto'}}/>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container:{flex:1, backgroundColor:'#fff', padding:16},
  header:{flexDirection:'row', alignItems:'center', marginBottom:18},
  name:{fontWeight:'700', fontSize:18, color:'#3a2a2a'},
  row:{flexDirection:'row', alignItems:'center', paddingVertical:14, borderBottomWidth:1, borderColor:'#f0e6e4'},
  rowText:{marginLeft:12, fontSize:15, color:'#3a2a2a'},
});

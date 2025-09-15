import React, {useEffect, useState} from 'react';
import {View, Text, StyleSheet, FlatList, TextInput, ActivityIndicator} from 'react-native';
import ProductCard from '../components/ProductCard';
import {getBeautyProducts} from '../services/api';

export default function HomeScreen({navigation}) {
  const [loading, setLoading] = useState(true);
  const [products, setProducts] = useState([]);
  const [query, setQuery] = useState('');

  const load = async () => {
    setLoading(true);
    try {
      const data = await getBeautyProducts(30);
      setProducts(data);
    } catch (e) {
      console.warn('Fetch error', e.message);
    } finally { setLoading(false); }
  };

  useEffect(()=>{ load(); }, []);

  const filtered = products.filter(p =>
    p.title.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Best Products</Text>
      <TextInput
        placeholder="Search"
        value={query} onChangeText={setQuery}
        style={styles.search}
      />

      {loading ? (
        <ActivityIndicator color="#b85c62" style={{marginTop:20}} />
      ) : (
        <FlatList
          data={filtered}
          keyExtractor={item => String(item.id)}
          numColumns={2}
          contentContainerStyle={{paddingHorizontal:10, paddingBottom:40}}
          renderItem={({item}) => (
            <ProductCard
              item={item}
              onPress={() => navigation.navigate('ProductDetails', {product: item})}
            />
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container:{flex:1, backgroundColor:'#fff'},
  header:{fontSize:20, fontWeight:'700', marginTop:10, paddingHorizontal:16, color:'#3a2a2a'},
  search:{
    backgroundColor:'#F7F3F3', margin:16, borderRadius:12, padding:12, borderWidth:1, borderColor:'#ead6d2'
  },
});

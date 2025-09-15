import React from 'react';
import {View, Text, Image, StyleSheet, ScrollView} from 'react-native';
import Button from '../components/Button';
import {useCart} from '../context/CartContext';

export default function ProductDetailsScreen({route}) {
  const {product} = route.params;
  const {addToCart} = useCart();

  return (
    <ScrollView style={{flex:1, backgroundColor:'#fff'}}>
      <Image source={{uri: product.thumbnail}} style={styles.img} />
      <View style={styles.content}>
        <Text style={styles.title}>{product.title}</Text>
        <Text style={styles.rating}>⭐ {product.rating}  |  {product.brand || 'Brand'}</Text>

        <View style={styles.priceRow}>
          <Text style={styles.price}>${product.price}</Text>
          {product.discountPercentage &&
            <Text style={styles.oldPrice}>
              {(product.price / (1 - product.discountPercentage/100)).toFixed(2)}
            </Text>}
        </View>

        <Text style={styles.desc}>{product.description}</Text>

        <Text style={styles.section}>Highlights</Text>
        <View style={styles.box}>
          <Text>• Dimensions: 10 x 4 cm</Text>
          <Text>• Warranty: 6 months</Text>
          <Text>• Shipping: Free over $25</Text>
        </View>

        <Button title="Add to Bag" onPress={() => addToCart(product)} style={{marginTop:10}} />

        <Text style={styles.section}>Ratings & Reviews</Text>
        <View style={styles.box}>
          <Text>“Great quality!” ★★★★☆</Text>
          <Text>“Very satisfied.” ★★★★★</Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  img:{width:'100%', height:320},
  content:{padding:16},
  title:{fontSize:20, fontWeight:'700', color:'#3a2a2a'},
  rating:{color:'#7b6666', marginTop:6},
  priceRow:{flexDirection:'row', alignItems:'center', marginTop:10},
  price:{color:'#b85c62', fontSize:18, fontWeight:'700', marginRight:10},
  oldPrice:{textDecorationLine:'line-through', color:'#999'},
  desc:{marginTop:10, color:'#444', lineHeight:20},
  section:{marginTop:18, marginBottom:6, fontWeight:'700', color:'#3a2a2a'},
  box:{backgroundColor:'#F8EDEA', borderRadius:12, padding:12, gap:4}
});

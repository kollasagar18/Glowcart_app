import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Icon from 'react-native-vector-icons/Ionicons';

import Onboarding from '../screens/OnboardingScreen';
import Login from '../screens/LoginScreen';
import Register from '../screens/RegisterScreen';
import Home from '../screens/HomeScreen';
import ProductDetails from '../screens/ProductDetailsScreen';
import Profile from '../screens/ProfileScreen';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function Tabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: '#b85c62',
      }}>
      <Tab.Screen
        name="Home"
        component={Home}
        options={{ tabBarIcon: ({color, size}) => <Icon name="home-outline" color={color} size={size} /> }}
      />
      <Tab.Screen
        name="Profile"
        component={Profile}
        options={{ tabBarIcon: ({color, size}) => <Icon name="person-outline" color={color} size={size} /> }}
      />
    </Tab.Navigator>
  );
}

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Onboarding" component={Onboarding} options={{ headerShown:false }} />
        <Stack.Screen name="Login" component={Login} options={{ headerShown:false }} />
        <Stack.Screen name="Register" component={Register} options={{ headerShown:false }} />
        <Stack.Screen name="Tabs" component={Tabs} options={{ headerShown:false }} />
        <Stack.Screen name="ProductDetails" component={ProductDetails} options={{ title: 'Details' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

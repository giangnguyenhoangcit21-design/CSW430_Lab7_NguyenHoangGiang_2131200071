import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { MenuProvider } from 'react-native-popup-menu';

import LoginScreen from './screens/LoginScreen';
import HomeScreen from './screens/HomeScreen';
import CustomerScreen from './screens/CustomerScreen';
import TransactionScreen from './screens/TransactionScreen';
import SettingScreen from './screens/SettingScreen';

import AddServiceScreen from './components/AddServiceScreen';
import ServiceDetailScreen from './components/ServiceDetailScreen';
import EditServiceScreen from './components/EditServiceScreen';
import AddCustomerScreen from './components/AddCustomerScreen';
import TransactionDetailScreen from './components/TransactionDetailScreen';

import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

import CustomerDetailScreen from './components/CustomerDetailScreen';
import EditCustomerScreen from './components/EditCustomerScreen';
import AddTransactionScreen from './components/AddTransactionScreen';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function MainTabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerStyle: { backgroundColor: '#ff4d6d' },
        headerTintColor: '#fff',
        tabBarActiveTintColor: '#ff4d6d',
        tabBarInactiveTintColor: 'gray',
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;

          if (route.name === 'Home') {
            iconName = focused ? 'home' : 'home-outline';
          } else if (route.name === 'Transaction') {
            iconName = 'cash-multiple';
          } else if (route.name === 'Customer') {
            iconName = focused ? 'account-group' : 'account-group-outline';
          } else if (route.name === 'Setting') {
            iconName = focused ? 'cog' : 'cog-outline';
          }
          return <Icon name={iconName} size={30} color={color} />;
        },
        tabBarStyle: { height: 60, paddingBottom: 5 },
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} options={{ title: 'Home' }} />
      <Tab.Screen name="Transaction" component={TransactionScreen} options={{ title: 'Transaction' }} />
      <Tab.Screen name="Customer" component={CustomerScreen} options={{ title: 'Customer' }} />
      <Tab.Screen name="Setting" component={SettingScreen} options={{ title: 'Setting' }} />
    </Tab.Navigator>
  );
}

export default function App() {
  return (
    <MenuProvider>
      <NavigationContainer>
        <Stack.Navigator initialRouteName="Login" screenOptions={{ headerStyle: { backgroundColor: '#ff4d6d' }, headerTintColor: '#fff' }}>
          <Stack.Screen name="Login" component={LoginScreen} options={{ headerShown: false }} />
          <Stack.Screen name="Main" component={MainTabNavigator} options={{ headerShown: false }} />
          <Stack.Screen name="AddService" component={AddServiceScreen} options={{ title: 'Add Service' }} />
          <Stack.Screen name="ServiceDetail" component={ServiceDetailScreen} options={{ title: 'Service detail' }} />
          <Stack.Screen name="EditService" component={EditServiceScreen} options={{ title: 'Edit Service' }} />
          <Stack.Screen name="AddCustomer" component={AddCustomerScreen} options={{ title: 'Add customer' }} />
          <Stack.Screen name="TransactionDetail" component={TransactionDetailScreen} options={{ title: 'Transaction detail' }} />
          <Stack.Screen name="CustomerDetail" component={CustomerDetailScreen} options={{ title: 'Customer detail' }} />
          <Stack.Screen name="EditCustomer" component={EditCustomerScreen} options={{ title: 'Edit customer' }} />
          <Stack.Screen name="AddTransaction" component={AddTransactionScreen} options={{ title: 'Add transaction' }} />
        </Stack.Navigator>
      </NavigationContainer>
    </MenuProvider>
  );
}
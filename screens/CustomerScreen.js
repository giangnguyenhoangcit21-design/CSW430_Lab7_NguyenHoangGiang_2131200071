import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import axiosClient from '../api/axiosClient';

export default function CustomerScreen({ navigation }) {
  const [customers, setCustomers] = useState([]);

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      fetchCustomers();
    });
    return unsubscribe;
  }, [navigation]);

  const fetchCustomers = async () => {
    try {
      const response = await axiosClient.get('/customers');
      setCustomers(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() => navigation.navigate('CustomerDetail', { id: item._id })}
    >
      <View style={styles.info}>
        <Text style={styles.text}><Text style={styles.bold}>Customer:</Text> {item.name}</Text>
        <Text style={styles.text}><Text style={styles.bold}>Phone:</Text> {item.phone}</Text>
        <Text style={styles.text}><Text style={styles.bold}>Total money:</Text> <Text style={styles.money}>{item.totalSpent} ₫</Text></Text>
      </View>
      <View style={styles.status}>
        <Text style={styles.loyalty}>{item.loyalty}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <FlatList data={customers} keyExtractor={item => item._id} renderItem={renderItem} />
      <TouchableOpacity style={styles.fab} onPress={() => navigation.navigate('AddCustomer')}>
        <Text style={styles.fabText}>+</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 10 },
  card: { flexDirection: 'row', padding: 15, borderWidth: 1, borderColor: '#ddd', borderRadius: 8, marginBottom: 10, justifyContent: 'space-between' },
  info: { flex: 1 },
  text: { fontSize: 14, marginBottom: 5 },
  bold: { fontWeight: 'bold' },
  money: { color: '#ff4d6d', fontWeight: 'bold' },
  status: { justifyContent: 'center', alignItems: 'center' },
  loyalty: { color: '#ff4d6d', fontWeight: 'bold', textTransform: 'capitalize' },
  fab: { position: 'absolute', right: 20, bottom: 20, backgroundColor: '#ff4d6d', width: 50, height: 50, borderRadius: 25, justifyContent: 'center', alignItems: 'center' },
  fabText: { color: '#fff', fontSize: 24, fontWeight: 'bold' }
});
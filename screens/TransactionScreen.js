import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import axiosClient from '../api/axiosClient';

export default function TransactionScreen({ navigation }) {
  const [transactions, setTransactions] = useState([]);

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      fetchTransactions();
    });
    return unsubscribe;
  }, [navigation]);

  const fetchTransactions = async () => {
    try {
      const response = await axiosClient.get('/transactions');
      setTransactions(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  const renderItem = ({ item }) => (
    <TouchableOpacity style={styles.card} onPress={() => navigation.navigate('TransactionDetail', { id: item._id })}>
      <View style={styles.headerRow}>
        <Text style={styles.idText}>{item.id} - {new Date(item.createdAt).toLocaleString()}</Text>
        <Text style={styles.status}>{item.status === 'cancelled' ? 'Cancelled' : ''}</Text>
      </View>
      {item.services.map((srv, index) => (
        <Text key={index} style={styles.serviceName}>- {srv.name}</Text>
      ))}
      <View style={styles.footerRow}>
        <Text style={styles.customer}>Customer: {item.customer?.name}</Text>
        <Text style={styles.price}>{item.price} ₫</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <FlatList data={transactions} keyExtractor={item => item._id} renderItem={renderItem} />
      <TouchableOpacity style={styles.fab} onPress={() => navigation.navigate('AddTransaction')}>
        <Text style={styles.fabText}>+</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 10 },
  card: { padding: 15, borderWidth: 1, borderColor: '#ddd', borderRadius: 8, marginBottom: 10 },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 5 },
  idText: { fontWeight: 'bold', fontSize: 12 },
  status: { color: 'red', fontWeight: 'bold', fontSize: 12 },
  serviceName: { fontSize: 14, color: '#555' },
  footerRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 10, alignItems: 'flex-end' },
  customer: { color: '#888', fontSize: 13 },
  price: { color: '#ff4d6d', fontWeight: 'bold', fontSize: 16 },
  fab: { position: 'absolute', right: 20, bottom: 20, backgroundColor: '#ff4d6d', width: 50, height: 50, borderRadius: 25, justifyContent: 'center', alignItems: 'center' },
  fabText: { color: '#fff', fontSize: 24, fontWeight: 'bold' }
});
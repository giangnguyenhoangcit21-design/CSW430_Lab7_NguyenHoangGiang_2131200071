import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import axiosClient from '../api/axiosClient'; 

export default function HomeScreen({ navigation }) {
  const [services, setServices] = useState([]);

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      fetchServices();
    });
    return unsubscribe;
  }, [navigation]);

  const fetchServices = async () => {
    try {
      const response = await axiosClient.get('/services');
      setServices(response.data);
    } catch (error) {
      console.error('Error fetching services:', error);
    }
  };

  const renderItem = ({ item }) => (
    <TouchableOpacity style={styles.card} onPress={() => navigation.navigate('ServiceDetail', { id: item._id })}>
      <Text style={styles.name} numberOfLines={1}>{item.name}</Text>
      <Text style={styles.price}>{item.price} ₫</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}><Text style={styles.logoText}>KAMI SPA</Text></View>
      <View style={styles.listHeader}>
        <Text style={styles.listTitle}>Service List</Text>
        <TouchableOpacity style={styles.addButton} onPress={() => navigation.navigate('AddService')}>
          <Text style={styles.addButtonText}>+</Text>
        </TouchableOpacity>
      </View>
      <FlatList data={services} keyExtractor={(item) => item._id} renderItem={renderItem} contentContainerStyle={{ paddingBottom: 20 }} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 15 },
  header: { alignItems: 'center', marginBottom: 20 },
  logoText: { fontSize: 24, fontWeight: 'bold', color: '#ff4d6d' },
  listHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 15 },
  listTitle: { fontSize: 18, fontWeight: 'bold' },
  addButton: { backgroundColor: '#ff4d6d', width: 30, height: 30, borderRadius: 15, justifyContent: 'center', alignItems: 'center' },
  addButtonText: { color: '#fff', fontSize: 20, fontWeight: 'bold' },
  card: { flexDirection: 'row', justifyContent: 'space-between', padding: 15, borderWidth: 1, borderColor: '#eee', borderRadius: 8, marginBottom: 10 },
  name: { fontSize: 16, flex: 1, marginRight: 10 },
  price: { fontSize: 16, fontWeight: 'bold' }
});
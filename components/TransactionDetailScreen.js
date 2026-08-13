import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Alert } from 'react-native';
import { Menu, MenuOptions, MenuOption, MenuTrigger } from 'react-native-popup-menu';
import axiosClient from '../api/axiosClient';

export default function TransactionDetailScreen({ route, navigation }) {
  const { id } = route.params;
  const [detail, setDetail] = useState(null);

  useEffect(() => {
    const fetchDetail = async () => {
      try {
        const response = await axiosClient.get(`/transactions/${id}`);
        setDetail(response.data);
      } catch (error) {
        console.error(error);
      }
    };
    fetchDetail();
  }, [id]);

  useEffect(() => {
    if (detail) {
      navigation.setOptions({
        headerRight: () => (
          <Menu>
            <MenuTrigger text=" ⋮ " customStyles={{ triggerText: { fontSize: 24, color: 'white', paddingRight: 10 } }} />
            <MenuOptions customStyles={{ optionsContainer: { paddingVertical: 5, width: 170 } }}>
              <MenuOption
                text="See more details"
                customStyles={{ optionText: { fontSize: 16, padding: 5, color: '#000' } }}
              />
              <MenuOption
                onSelect={handleCancelConfirm}
                text="Cancel transaction"
                customStyles={{ optionText: { color: 'red', fontSize: 16, padding: 5 } }}
              />
            </MenuOptions>
          </Menu>
        ),
      });
    }
  }, [navigation, detail]);

  const handleCancelConfirm = () => {
    Alert.alert(
      'Warning',
      'Are you sure you want to cancel this transaction? This will affect the customer transaction information',
      [
        { text: 'YES', onPress: cancelTransaction },
        { text: 'CANCEL', style: 'cancel' },
      ]
    );
  };

  const cancelTransaction = async () => {
    try {
      await axiosClient.delete(`/transactions/${id}`);
      navigation.goBack();
    } catch (error) {
      Alert.alert('Error', 'Failed to cancel transaction');
    }
  };

  if (!detail) return <View style={styles.container}><Text>Loading...</Text></View>;

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.sectionTitle}>General information</Text>
      <View style={styles.row}><Text>Transaction code</Text><Text style={styles.bold}>{detail.id}</Text></View>
      <View style={styles.row}><Text>Customer</Text><Text style={styles.bold}>{detail.customer?.name} - {detail.customer?.phone}</Text></View>
      <View style={styles.row}><Text>Creation time</Text><Text style={styles.bold}>{new Date(detail.createdAt).toLocaleString()}</Text></View>

      <Text style={styles.sectionTitle}>Services list</Text>
      {detail.services.map((srv, index) => (
        <View key={index} style={styles.row}>
          <Text style={{ flex: 2 }}>{srv.name}</Text>
          <Text style={{ flex: 1, textAlign: 'center' }}>x{srv.quantity}</Text>
          <Text style={{ flex: 1, textAlign: 'right', fontWeight: 'bold' }}>{srv.price} ₫</Text>
        </View>
      ))}
      <View style={styles.row}><Text>Total</Text><Text style={styles.bold}>{detail.priceBeforePromotion} ₫</Text></View>

      <Text style={styles.sectionTitle}>Cost</Text>
      <View style={styles.row}><Text>Amount of money</Text><Text style={styles.bold}>{detail.priceBeforePromotion} ₫</Text></View>
      <View style={styles.row}><Text>Discount</Text><Text style={styles.bold}>-{detail.priceBeforePromotion - detail.price} ₫</Text></View>
      <View style={[styles.row, { borderTopWidth: 1, paddingTop: 10, borderColor: '#eee' }]}>
        <Text style={{ fontWeight: 'bold', fontSize: 16 }}>Total payment</Text>
        <Text style={{ fontWeight: 'bold', fontSize: 16, color: '#ff4d6d' }}>{detail.price} ₫</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 15, backgroundColor: '#fff' },
  sectionTitle: { color: '#ff4d6d', fontWeight: 'bold', fontSize: 16, marginTop: 20, marginBottom: 10 },
  row: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 8 },
  bold: { fontWeight: 'bold' }
});
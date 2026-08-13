import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Alert } from 'react-native';
import { Menu, MenuOptions, MenuOption, MenuTrigger } from 'react-native-popup-menu';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import axiosClient from '../api/axiosClient';

export default function CustomerDetailScreen({ route, navigation }) {
    const { id } = route.params;
    const [customer, setCustomer] = useState(null);

    useEffect(() => {
        const unsubscribe = navigation.addListener('focus', () => {
            fetchCustomerDetail();
        });
        return unsubscribe;
    }, [navigation, id]);

    const fetchCustomerDetail = async () => {
        try {
            const response = await axiosClient.get(`/customers/${id}`);
            setCustomer(response.data);
        } catch (error) {
            console.error(error);
            Alert.alert('Error', 'Failed to load customer data!');
        }
    };

    const formatMoney = (amount) => {
        return amount ? amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".") : "0";
    };

    const getActualTotalSpent = () => {
        if (!customer || !customer.transactions) return 0;
        return customer.transactions
            .filter(item => item.status !== 'cancelled')
            .reduce((sum, item) => sum + item.price, 0);
    };

    useEffect(() => {
        if (customer) {
            navigation.setOptions({
                headerRight: () => (
                    <Menu>
                        <MenuTrigger text=" ⋮ " customStyles={{ triggerText: { fontSize: 24, color: 'white', paddingRight: 10 } }} />
                        <MenuOptions customStyles={{ optionsContainer: { paddingVertical: 5, width: 130 } }}>
                            <MenuOption onSelect={() => navigation.navigate('EditCustomer', { customer })}>
                                <View style={styles.menuRow}>
                                    <Icon name="pencil" size={20} color="gray" />
                                    <Text style={styles.menuText}>Edit</Text>
                                </View>
                            </MenuOption>
                            <MenuOption onSelect={handleDeleteConfirm}>
                                <View style={styles.menuRow}>
                                    <Icon name="trash-can-outline" size={20} color="#ff4d6d" />
                                    <Text style={[styles.menuText, { color: '#ff4d6d' }]}>Delete</Text>
                                </View>
                            </MenuOption>
                        </MenuOptions>
                    </Menu>
                ),
            });
        }
    }, [navigation, customer]);

    const handleDeleteConfirm = () => {
        Alert.alert(
            'Alert',
            'Are you sure you want to remove this client? This will not be possible to return',
            [
                { text: 'CANCEL', style: 'cancel' },
                { text: 'DELETE', onPress: deleteCustomer, style: 'destructive' },
            ]
        );
    };

    const deleteCustomer = async () => {
        try {
            await axiosClient.delete(`/customers/${id}`);
            navigation.goBack();
        } catch (error) {
            Alert.alert('Error', 'Failed to delete customer');
        }
    };

    if (!customer) return <View style={styles.container}><Text>Loading...</Text></View>;

    return (
        <ScrollView style={styles.container}>
            <View style={styles.card}>
                <Text style={styles.sectionTitle}>General information</Text>
                <Text style={styles.text}><Text style={styles.bold}>Name:</Text> {customer.name}</Text>
                <Text style={styles.text}><Text style={styles.bold}>Phone:</Text> {customer.phone}</Text>

                <Text style={styles.text}>
                    <Text style={styles.bold}>Total spent:</Text> <Text style={styles.money}>{formatMoney(getActualTotalSpent())} ₫</Text>
                </Text>

                <Text style={styles.text}><Text style={styles.bold}>Time:</Text> {customer.createdAt ? new Date(customer.createdAt).toLocaleString() : ''}</Text>
                <Text style={styles.text}><Text style={styles.bold}>Last update:</Text> {customer.updatedAt ? new Date(customer.updatedAt).toLocaleString() : ''}</Text>
            </View>

            <Text style={styles.historyTitle}>Transaction history</Text>
            {customer.transactions?.map((item, index) => (
                <View key={index} style={styles.historyCard}>
                    <Text style={styles.historyHeader}>
                        {item.id} - {new Date(item.createdAt).toLocaleString()}
                        {item.status === 'cancelled' ? ' (Cancelled)' : ''}
                    </Text>
                    {item.services?.map((srv, idx) => (
                        <Text key={idx} style={styles.serviceItem}>- {srv.name}</Text>
                    ))}
                    <Text style={styles.historyPrice}>{formatMoney(item.price)} ₫</Text>
                </View>
            ))}
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#f5f5f5', padding: 10 },
    card: { backgroundColor: '#fff', padding: 15, borderRadius: 8, marginBottom: 15 },
    sectionTitle: { color: '#ff4d6d', fontWeight: 'bold', fontSize: 16, marginBottom: 10 },
    text: { fontSize: 14, marginBottom: 5, color: '#333' },
    bold: { fontWeight: 'bold' },
    money: { color: '#ff4d6d', fontWeight: 'bold' },
    historyTitle: { color: '#ff4d6d', fontWeight: 'bold', fontSize: 16, marginBottom: 10, marginLeft: 5 },
    historyCard: { backgroundColor: '#fff', padding: 15, borderRadius: 8, marginBottom: 10, borderWidth: 1, borderColor: '#ddd' },
    historyHeader: { fontWeight: 'bold', color: '#000', marginBottom: 5 },
    serviceItem: { color: '#555', marginTop: 3 },
    historyPrice: { color: '#ff4d6d', fontWeight: 'bold', textAlign: 'right', marginTop: 5, fontSize: 15 },
    menuRow: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 10, paddingVertical: 5 },
    menuText: { fontSize: 16, marginLeft: 10, color: '#333' }
});
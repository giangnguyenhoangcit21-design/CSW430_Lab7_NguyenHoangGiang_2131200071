import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { Dropdown } from 'react-native-element-dropdown';
import BouncyCheckbox from 'react-native-bouncy-checkbox';
import axiosClient from '../api/axiosClient';

export default function AddTransactionScreen({ navigation }) {
    const [customers, setCustomers] = useState([]);
    const [services, setServices] = useState([]);

    const [selectedCustomer, setSelectedCustomer] = useState(null);
    const [selectedServices, setSelectedServices] = useState([]);

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const cusRes = await axiosClient.get('/customers');
            const srvRes = await axiosClient.get('/services');
            setCustomers(cusRes.data);
            setServices(srvRes.data);
        } catch (error) {
            console.error(error);
        }
    };

    const handleToggleService = (service, isChecked) => {
        if (isChecked) {
            setSelectedServices([...selectedServices, { _id: service._id, quantity: 1, price: service.price }]);
        } else {
            setSelectedServices(selectedServices.filter(s => s._id !== service._id));
        }
    };

    const updateQuantity = (id, delta) => {
        setSelectedServices(prev => prev.map(s => {
            if (s._id === id) {
                const newQuantity = Math.max(1, s.quantity + delta);
                return { ...s, quantity: newQuantity };
            }
            return s;
        }));
    };

    const calculateTotal = () => {
        return selectedServices.reduce((total, s) => total + (s.price * s.quantity), 0);
    };

    const handleAddTransaction = async () => {
        if (!selectedCustomer) {
            Alert.alert('Warning', 'Please select a customer');
            return;
        }
        if (selectedServices.length === 0) {
            Alert.alert('Warning', 'Please select at least one service');
            return;
        }

        try {
            const payload = {
                customerId: selectedCustomer,
                services: selectedServices.map(s => ({
                    _id: s._id,
                    quantity: s.quantity,
                    userId: "640e9876a6bb10819ee5db96"
                }))
            };
            await axiosClient.post('/transactions', payload);
            Alert.alert('Success', 'Transaction added successfully');
            navigation.goBack();
        } catch (error) {
            Alert.alert('Error', 'Failed to add transaction');
        }
    };

    return (
        <View style={styles.container}>
            <ScrollView>
                <Text style={styles.label}>Customer *</Text>
                <Dropdown
                    style={styles.dropdown}
                    data={customers}
                    labelField="name"
                    valueField="_id"
                    placeholder="Select custommer"
                    value={selectedCustomer}
                    onChange={item => setSelectedCustomer(item._id)}
                />

                {services.map((item) => {
                    const selected = selectedServices.find(s => s._id === item._id);
                    return (
                        <View key={item._id} style={styles.serviceContainer}>
                            <BouncyCheckbox
                                size={24}
                                fillColor="#f8a55e"
                                unfillColor="#FFFFFF"
                                text={item.name}
                                iconStyle={{ borderColor: "#f8a55e", borderRadius: 12 }}
                                innerIconStyle={{ borderWidth: 1, borderRadius: 12 }}
                                textStyle={{ textDecorationLine: "none", color: '#555', fontSize: 16 }}
                                onPress={(isChecked) => handleToggleService(item, isChecked)}
                            />

                            {selected && (
                                <View style={styles.serviceDetails}>
                                    <View style={styles.controlsRow}>
                                        <View style={styles.quantityContainer}>
                                            <TouchableOpacity style={styles.qtyBtn} onPress={() => updateQuantity(item._id, -1)}>
                                                <Text style={styles.qtyText}>-</Text>
                                            </TouchableOpacity>
                                            <View style={styles.qtyValueBox}>
                                                <Text style={styles.qtyValue}>{selected.quantity}</Text>
                                            </View>
                                            <TouchableOpacity style={styles.qtyBtn} onPress={() => updateQuantity(item._id, 1)}>
                                                <Text style={styles.qtyText}>+</Text>
                                            </TouchableOpacity>
                                        </View>

                                        <View style={styles.executorBox}>
                                            <Text style={{ color: '#555' }}>Executor</Text>
                                            <Text style={{ color: '#555', fontSize: 12 }}>▼</Text>
                                        </View>
                                    </View>
                                    <Text style={styles.priceText}>
                                        Price: <Text style={styles.priceRed}>{selected.price} ₫</Text>
                                    </Text>
                                </View>
                            )}
                        </View>
                    );
                })}
            </ScrollView>

            <TouchableOpacity style={styles.footerButton} onPress={handleAddTransaction}>
                <Text style={styles.footerText}>See summary: ({calculateTotal()} ₫)</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, padding: 15, backgroundColor: '#fff' },
    label: { fontSize: 16, fontWeight: 'bold', marginBottom: 10 },
    dropdown: { height: 50, borderColor: '#ddd', borderWidth: 1, borderRadius: 8, paddingHorizontal: 10, marginBottom: 20 },
    serviceContainer: { marginBottom: 20 },
    serviceDetails: { marginTop: 10, marginLeft: 34 },
    controlsRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
    quantityContainer: { flexDirection: 'row', borderWidth: 1, borderColor: '#ddd', borderRadius: 4, overflow: 'hidden' },
    qtyBtn: { width: 35, height: 35, justifyContent: 'center', alignItems: 'center', backgroundColor: '#fff' },
    qtyText: { fontSize: 18, color: '#333' },
    qtyValueBox: { width: 40, height: 35, justifyContent: 'center', alignItems: 'center', borderLeftWidth: 1, borderRightWidth: 1, borderColor: '#ddd' },
    qtyValue: { fontSize: 16, color: '#333' },
    executorBox: { marginLeft: 15, borderWidth: 1, borderColor: '#ddd', borderRadius: 8, paddingHorizontal: 10, height: 35, flex: 1, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
    priceText: { color: '#000', fontSize: 14 },
    priceRed: { color: '#ff4d6d', fontWeight: 'bold' },
    footerButton: { backgroundColor: '#ff4d6d', padding: 15, borderRadius: 8, alignItems: 'center', marginTop: 10 },
    footerText: { color: '#fff', fontSize: 16, fontWeight: 'bold' }
});
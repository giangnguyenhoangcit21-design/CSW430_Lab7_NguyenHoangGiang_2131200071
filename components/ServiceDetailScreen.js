import React, { useEffect, useState } from 'react';
import { View, Text, Alert, StyleSheet } from 'react-native';
import { Menu, MenuOptions, MenuOption, MenuTrigger } from 'react-native-popup-menu';
import axiosClient from '../api/axiosClient';

export default function ServiceDetailScreen({ route, navigation }) {
    const { id } = route.params;
    const [service, setService] = useState(null);

    useEffect(() => {
        fetchServiceDetail();
    }, []);
    useEffect(() => {
        if (service) {
            navigation.setOptions({
                headerRight: () => (
                    <Menu>
                        <MenuTrigger text=" ⋮ " customStyles={{ triggerText: { fontSize: 24, color: 'white', paddingRight: 10 } }} />
                        <MenuOptions>
                            <MenuOption onSelect={() => navigation.navigate('EditService', { service })} text="Edit" />
                            <MenuOption onSelect={handleDeleteConfirm} text="Delete" />
                        </MenuOptions>
                    </Menu>
                ),
            });
        }
    }, [navigation, service]);

    const fetchServiceDetail = async () => {
        try {
            const response = await axiosClient.get(`/services/${id}`);
            setService(response.data);
        } catch (error) {
            console.error('Error fetching service details:', error);
        }
    };

    const handleDeleteConfirm = () => {
        Alert.alert(
            "Warning",
            "Are you sure you want to remove this service? This operation cannot be returned",
            [
                { text: "CANCEL", style: "cancel" },
                { text: "DELETE", onPress: deleteService }
            ]
        );
    };

    const deleteService = async () => {
        try {
            await axiosClient.delete(`/services/${id}`);
            navigation.goBack();
        } catch (error) {
            Alert.alert('Error', 'Failed to delete service');
        }
    };

    if (!service) return <View style={styles.container}><Text>Loading...</Text></View>;

    return (
        <View style={styles.container}>
            <Text style={styles.text}><Text style={styles.bold}>Service name:</Text> {service.name}</Text>
            <Text style={styles.text}><Text style={styles.bold}>Price:</Text> {service.price} ₫</Text>
            <Text style={styles.text}><Text style={styles.bold}>Creator:</Text> {service.createdBy}</Text>
            <Text style={styles.text}><Text style={styles.bold}>Time:</Text> {service.createdAt}</Text>
            <Text style={styles.text}><Text style={styles.bold}>Final update:</Text> {service.updatedAt}</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, padding: 20, backgroundColor: '#fff' },
    text: { fontSize: 16, marginBottom: 10 },
    bold: { fontWeight: 'bold' }
});

import React, { useEffect, useState } from 'react';
import { View, Text, ActivityIndicator, StyleSheet, Image } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { fetchAuthUser } from '../api';

export default function ProfileScreen() {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadProfile();
    }, []);

    const loadProfile = async () => {
        setLoading(true);
        try {
            const token = await AsyncStorage.getItem('accessToken');
            if (!token) {
                const stored = await AsyncStorage.getItem('authUser');
                setUser(stored ? JSON.parse(stored) : null);
            } else {
                const u = await fetchAuthUser(token);
                setUser(u);
            }
        } catch (e) {
            console.warn(e);
        } finally { setLoading(false); }
    };

    if (loading) return <ActivityIndicator style={{ marginTop: 40 }} />;
    if (!user) return <Text style={{ textAlign: 'center', marginTop: 40 }}>No profile found</Text>;

    return (
        <View style={styles.container}>
            <Image source={{ uri: user.image || `https://i.pravatar.cc/200?u=${user.id}` }} style={styles.avatar} />
            <Text style={styles.name}>{user.firstName} {user.lastName}</Text>
            <Text style={styles.info}>{user.email}</Text>
            <Text style={styles.info}>{user.phone}</Text>

            <View style={{ marginTop: 18 }}>
                <Text style={{ fontWeight: '700' }}>Address</Text>
                <Text>{user.address?.address}, {user.address?.city}, {user.address?.state}</Text>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        padding: 18,
        alignItems: 'center'
    },
    avatar: {
        width: 120,
        height: 120,
        borderRadius: 60,
        marginBottom: 12
    },
    name: {
        fontSize: 20,
        fontWeight: '700'
    },
    info: {
        color: '#555'
    }
});


import React, { useEffect, useState } from 'react';
import { View, FlatList, TextInput, ActivityIndicator, StyleSheet, Text } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

import { fetchUsers } from '../api';
import ContactCard from '../components/ContactCard';

export default function AddressBookScreen() {
    const [users, setUsers] = useState([]);
    const [favs, setFavs] = useState({});
    const [search, setSearch] = useState('');
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        loadFavs();
        loadUsers();
    }, []);

    const loadFavs = async () => {
        const j = await AsyncStorage.getItem('favourites');
        const arr = j ? JSON.parse(j) : [];
        const map = {};
        arr.forEach(u => map[u.id] = true);
        setFavs(map);
    };

    const loadUsers = async (q) => {
        setLoading(true);
        try {
            const data = await fetchUsers({ limit: 50, q });
            setUsers(data.users || []);
        } catch (e) {
            console.warn(e);
        } finally { setLoading(false); }
    };

    const toggleFavourite = async (user) => {
        const j = await AsyncStorage.getItem('favourites');
        const arr = j ? JSON.parse(j) : [];
        const exists = arr.find(x => x.id === user.id);
        let newArr;
        if (exists) newArr = arr.filter(x => x.id !== user.id);
        else newArr = [...arr, user];
        await AsyncStorage.setItem('favourites', JSON.stringify(newArr));
        loadFavs();
    };

    return (
        <View style={{ flex: 1 }}>
            <TextInput placeholder="Search by name, email or phone..." style={styles.search} value={search} onChangeText={(t) => { setSearch(t); loadUsers(t); }} />
            {loading ? <ActivityIndicator style={{ marginTop: 20 }} /> :
                <FlatList
                    data={users}
                    keyExtractor={(it) => String(it.id)}
                    renderItem={({ item }) => (
                        <ContactCard user={item} isFavourite={!!favs[item.id]} toggleFavourite={toggleFavourite} onPress={() => { }} />
                    )}
                    ListEmptyComponent={<Text style={{ textAlign: 'center', marginTop: 20 }}>No contacts</Text>}
                />}
        </View>
    );
}

const styles = StyleSheet.create({
    search: {
        margin: 12,
        backgroundColor: '#fff',
        padding: 12,
        borderRadius: 8
    }
});

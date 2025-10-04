
import React from 'react';
import { View, Text, Image, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function ContactCard({ user, onPress, isFavourite, toggleFavourite }) {
    return (
        <Pressable onPress={onPress} style={styles.card}>
            <Image source={{ uri: user.image || `https://i.pravatar.cc/150?u=${user.id}` }} style={styles.avatar} />
            <View style={{ flex: 1 }}>
                <Text style={styles.name}>{user.firstName} {user.lastName}</Text>
                <Text style={styles.sub}>{user.email}</Text>
                <Text style={styles.sub}>{user.phone}</Text>
            </View>
            <Pressable onPress={() => toggleFavourite(user)} style={styles.favButton}>
                <Ionicons
                    name={isFavourite ? 'heart' : 'heart-outline'}
                    size={24}
                    color={isFavourite ? 'red' : '#888'}
                />
            </Pressable>
        </Pressable>
    );
}

const styles = StyleSheet.create({
    card: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 12,
        backgroundColor: '#fff',
        marginVertical: 6,
        marginHorizontal: 12,
        borderRadius: 8,
        elevation: 1
    },
    avatar: {
        width: 56,
        height: 56,
        borderRadius: 28,
        marginRight: 12
    },
    name: {
        fontWeight: '600',
        fontSize: 16
    },
    sub: {
        color: '#555',
        fontSize: 12
    },
    favButton: {
        paddingHorizontal: 12,
        paddingVertical: 8
    }
});

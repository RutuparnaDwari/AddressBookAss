import React, { useState, useCallback } from 'react';
import { View, FlatList, Text } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFocusEffect } from '@react-navigation/native'; 
import ContactCard from '../components/ContactCard';

export default function FavouritesScreen() {
  const [list, setList] = useState([]);

 
  useFocusEffect(
    useCallback(() => {
      loadFavourites();
    }, [])
  );

  const loadFavourites = async () => {
    try {
      const data = await AsyncStorage.getItem('favourites');
      setList(data ? JSON.parse(data) : []);
    } catch (error) {
      console.log('Error loading favourites:', error);
    }
  };

  const toggleFavourite = async (user) => {
    const updatedList = list.filter((item) => item.id !== user.id);
    await AsyncStorage.setItem('favourites', JSON.stringify(updatedList));
    setList(updatedList);
  };

  return (
    <View style={{ flex: 1 }}>
      <FlatList
        data={list}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <ContactCard
            user={item}
            isFavourite={true}
            toggleFavourite={toggleFavourite}
            onPress={() => {}}
          />
        )}
        ListEmptyComponent={
          <Text style={{ textAlign: 'center', marginTop: 20 }}>
            No favourites yet
          </Text>
        }
      />
    </View>
  );
}

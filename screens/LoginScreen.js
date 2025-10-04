
import React, { useState } from 'react';
import { View, Text, TextInput, Pressable, StyleSheet, Alert, ActivityIndicator } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { login } from '../api';


export default function LoginScreen({ navigation }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!username || !password) return Alert.alert('Enter username and password');
    setLoading(true);
    try {
      const data = await login(username, password);
      console.log(data,"data")
      await AsyncStorage.setItem('accessToken', data.accessToken);
      await AsyncStorage.setItem('authUser', JSON.stringify(data));
      setLoading(false);
      navigation.replace('HomeTabs');
    } catch (err) {
      setLoading(false);
      Alert.alert('Login failed', err?.response?.data?.message || err.message);
      console.log('error',err?.response?.data?.message)
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Address Book — Login</Text>
      <TextInput 
      value={username} 
      onChangeText={setUsername} 
      placeholder="username" 
      style={styles.input} 
      autoCapitalize="none" />
      <TextInput 
      value={password} 
      onChangeText={setPassword} 
      placeholder="password" 
      style={styles.input} 
      secureTextEntry />
      <Pressable style={styles.button} onPress={handleLogin}>
        {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.btnText}>Login</Text>}
      </Pressable>
     
    </View>
  );
}

const styles = StyleSheet.create({
  container: 
  { 
    flex:1, 
    justifyContent:'center',
     padding:20, 
     backgroundColor:'#f2f4f7' ,
     gap:10
    },
  title: { 
    fontSize:20, 
    fontWeight:'700', 
    marginBottom:24, 
    textAlign:'center' 
},
  input: { 
    backgroundColor:'#fff', 
    padding:12, 
    borderRadius:8, 
    marginBottom:1,
    borderWidth:1
},
  button: { 
    backgroundColor:'#0b84ff', 
    padding:14, 
    borderRadius:8, 
    alignItems:'center' 
},
  btnText: { 
    color:'#fff', 
    fontWeight:'700' ,
    fontSize:16
},
});

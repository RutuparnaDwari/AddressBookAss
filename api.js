
import axios from 'axios';
const API_BASE = 'https://dummyjson.com';

export const api = axios.create({
  baseURL: API_BASE,
  headers: { 'Content-Type': 'application/json' },
});

// login
export async function login(username, password, expiresInMins = 60) {
  const res = await api.post('/user/login', { username, password, expiresInMins });
  console.log(res,"res")
  return res.data; 
}

// get users 
export async function fetchUsers({ limit = 30, skip = 0, q } = {}) {
  const params = { limit, skip };
  const path = q ? `/users/search?q=${encodeURIComponent(q)}&limit=${limit}&skip=${skip}` : `/users?limit=${limit}&skip=${skip}`;
  const res = await api.get(path);
  return res.data; 
}

// get one user
export async function fetchUserById(id) {
  const res = await api.get(`/users/${id}`);
  return res.data;
}

// get authenticated user 
export async function fetchAuthUser(token) {
  const res = await api.get('/user/me', {
    headers: { Authorization: `Bearer ${token}` }
  });
  return res.data;
}

import axios from 'axios';

const API_URL = import.meta.env.VITE_API_BASE_URL;

export async function getServerData(url, callback) {
  try {
    const token = localStorage.getItem('adminToken');
    const headers = token ? { 'x-auth-token': token } : {};
    
    const { data } = await axios.get(`${API_URL}${url}`, { headers });
    return callback ? callback(data) : data;
  } catch (error) {
    console.error('GET Error:', error);
    throw error;
  }
}

export async function postServerData(url, result, callback) {
  try {
    const token = localStorage.getItem('adminToken');
    const headers = token ? { 'x-auth-token': token } : {};
    
    const { data } = await axios.post(`${API_URL}${url}`, result, { headers });
    return callback ? callback(data) : data;
  } catch (error) {
    console.error('POST Error:', error);
    throw error;
  }
}
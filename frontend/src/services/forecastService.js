import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api/v1/forecast';

export const predictDemand = async (formData) => {
  try {
    const response = await axios.post(API_BASE_URL, formData, {
      headers: {
        'Content-Type': 'application/json',
      },
    });
    return response.data;
  } catch (error) {
    console.error('Error fetching demand forecast:', error);
    throw error.response?.data || { message: 'Failed to connect to backend server' };
  }
};
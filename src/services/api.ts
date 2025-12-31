import axios from 'axios';
import { CalculateRequest, CompositeRequest } from '../types';

const API_BASE_URL = 'http://localhost:5000';

export const calculateChart = async (request: CalculateRequest): Promise<string> => {
  try {
    const response = await axios.post(`${API_BASE_URL}/v2/markdown/calculate`, request, {
      headers: {
        'Content-Type': 'application/json',
        'accept': '*/*'
      }
    });
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      throw new Error(`API Error: ${error.message} - ${JSON.stringify(error.response?.data)}`);
    }
    throw error;
  }
};

export const calculateComposite = async (request: CompositeRequest): Promise<string> => {
  try {
    const response = await axios.post(`${API_BASE_URL}/v3/composite/markdown`, request, {
      headers: {
        'Content-Type': 'application/json',
        'accept': '*/*'
      }
    });
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      throw new Error(`API Error: ${error.message} - ${JSON.stringify(error.response?.data)}`);
    }
    throw error;
  }
};

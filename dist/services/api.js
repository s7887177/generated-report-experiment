"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.calculateComposite = exports.calculateChart = void 0;
const axios_1 = __importDefault(require("axios"));
const API_BASE_URL = 'http://localhost:5000';
const calculateChart = async (request) => {
    try {
        const response = await axios_1.default.post(`${API_BASE_URL}/v2/markdown/calculate`, request, {
            headers: {
                'Content-Type': 'application/json',
                'accept': '*/*'
            }
        });
        return response.data;
    }
    catch (error) {
        if (axios_1.default.isAxiosError(error)) {
            throw new Error(`API Error: ${error.message} - ${JSON.stringify(error.response?.data)}`);
        }
        throw error;
    }
};
exports.calculateChart = calculateChart;
const calculateComposite = async (request) => {
    try {
        const response = await axios_1.default.post(`${API_BASE_URL}/v3/composite/markdown`, request, {
            headers: {
                'Content-Type': 'application/json',
                'accept': '*/*'
            }
        });
        return response.data;
    }
    catch (error) {
        if (axios_1.default.isAxiosError(error)) {
            throw new Error(`API Error: ${error.message} - ${JSON.stringify(error.response?.data)}`);
        }
        throw error;
    }
};
exports.calculateComposite = calculateComposite;

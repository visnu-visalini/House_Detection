import axios from 'axios';
import {
  buildPublishedProperty,
  buildSearchResults,
  buildUploadResponse,
  demoUsers,
  generateAnalysisFromUploads,
} from './mockData';

const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:8000',
  timeout: 20000,
});

function normalizeError(error, fallbackMessage) {
  const message =
    error?.response?.data?.message ||
    error?.response?.data?.detail ||
    error?.message ||
    fallbackMessage;

  return new Error(message);
}

export async function loginUser({ role, email, password }) {
  try {
    const response = await api.post('/login', { role, email, password });
    return response.data;
  } catch {
    const account = demoUsers[role];

    if (!account) {
      throw new Error('Unsupported role selected.');
    }

    if (email !== account.email || password !== account.password) {
      throw new Error('Use the demo credentials shown in the form.');
    }

    return {
      id: account.id,
      name: account.name,
      email: account.email,
      role: account.role,
      avatar: account.avatar,
    };
  }
}

export async function searchProperties({ query, filters, properties }) {
  try {
    const response = await api.get('/search', {
      params: {
        query,
        ...filters,
      },
    });

    return response.data?.properties || response.data || [];
  } catch {
    return buildSearchResults({ query, filters, properties });
  }
}

export async function uploadImages(files, onProgress) {
  const formData = new FormData();
  files.forEach((file) => formData.append('images', file));

  try {
    const response = await api.post('/upload-images', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
      onUploadProgress: (event) => {
        if (!event.total) return;
        onProgress?.(Math.round((event.loaded * 100) / event.total));
      },
    });

    return response.data?.files || response.data || [];
  } catch {
    onProgress?.(100);
    return buildUploadResponse(files);
  }
}

export async function getAIAnalysis({ files }) {
  try {
    const response = await api.post('/analysis', {
      files: files.map((file) => ({
        id: file.id,
        name: file.name,
      })),
    });

    return response.data;
  } catch {
    return generateAnalysisFromUploads(files);
  }
}

export async function publishListing(payload) {
  try {
    const response = await api.post('/listings', payload);
    return response.data;
  } catch (error) {
    if (payload?.analysis) {
      return buildPublishedProperty(payload);
    }

    throw normalizeError(error, 'Unable to publish listing.');
  }
}

export default api;

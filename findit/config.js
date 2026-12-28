// config.js
// Centralized configuration for server connection
import { Platform } from 'react-native';

// Server IP Address - this is your machine's IP on the local network
const SERVER_IP = '192.168.105.195';  // Make sure this matches your computer's IP address

// API Configuration
const API_CONFIG = {
  // Server IP address and port - using environment variables with fallbacks
  IP_ADDRESS: process.env.API_HOST || Platform.select({
    ios: SERVER_IP,
    android: SERVER_IP,
    web: 'localhost'
  }),
  PORT: process.env.API_PORT || '5000',
  
  // Full URLs for different endpoints
  get BASE_URL() {
    return Platform.select({
      ios: `http://${this.IP_ADDRESS}`,
      android: `http://${this.IP_ADDRESS}`,
      web: `http://${this.IP_ADDRESS}`
    });
  },

  get API_URL() {
    return `${this.BASE_URL}:${this.PORT}`;
  },

  // Stability AI — set EXPO_PUBLIC_STABILITY_API_KEY or STABILITY_API_KEY locally (never commit real keys)
  STABILITY_API_KEY: process.env.EXPO_PUBLIC_STABILITY_API_KEY || process.env.STABILITY_API_KEY || '',
  STABILITY_API_URL: 'https://api.stability.ai/v1/generation/stable-diffusion-xl-1024-v1-0/text-to-image',

  // Hugging Face — set EXPO_PUBLIC_HUGGING_FACE_API_KEY locally
  HUGGING_FACE_API_KEY: process.env.EXPO_PUBLIC_HUGGING_FACE_API_KEY || '',

  // DeepFace API Configuration
  DEEPFACE_API_URL: 'https://api.deepface.com/v1/face/verify',
  DEEPFACE_API_KEY: process.env.DEEPFACE_API_KEY || 'YOUR_DEEPFACE_API_KEY',

  // BLIP2 API Configuration
  BLIP2_API_URL: process.env.BLIP2_API_URL || 'https://533a-34-132-38-207.ngrok-free.app/caption', // Using environment variable with fallback

  // Common endpoints
  get LOGIN_URL() {
    return `${this.API_URL}/login`;
  },

  get REGISTER_URL() {
    return `${this.API_URL}/register`;
  },
  
  // Lost and Found endpoints
  get LOST_ITEMS_URL() {
    return `${this.API_URL}/lostitem`;
  },

  get FOUND_ITEMS_URL() {
    return `${this.API_URL}/founditem`;
  },
  
  // Other configuration constants
  POLLING_INTERVAL: 5000, // 5 seconds - more frequent polling for notifications
  
  // API Endpoints
  get loginEndpoint() {
    return this.LOGIN_URL;
  },

  get registerEndpoint() {
    return this.REGISTER_URL;
  },

  get lostItemEndpoint() {
    return this.LOST_ITEMS_URL;
  },

  get foundItemEndpoint() {
    return this.FOUND_ITEMS_URL;
  },

  get profileEndpoint() {
    return `${this.API_URL}/profile`;
  },

  get messagesEndpoint() {
    return `${this.API_URL}/api/messages`;
  },

  get notificationsEndpoint() {
    return `${this.API_URL}/notifications`;
  }
};

export default API_CONFIG;
export const { 
  API_URL, 
  POLLING_INTERVAL,
  IP_ADDRESS,
  PORT,
  STABILITY_API_KEY,
  STABILITY_API_URL,
  HUGGING_FACE_API_KEY,
  DEEPFACE_API_URL,
  DEEPFACE_API_KEY,
  BLIP2_API_URL
} = API_CONFIG;
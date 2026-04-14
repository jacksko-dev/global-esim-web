/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, createContext, useContext } from 'react';
import { 
  BrowserRouter as Router, 
  Routes, 
  Route, 
  Link, 
  useNavigate, 
  useLocation 
} from 'react-router-dom';
import { 
  Globe, 
  ShoppingCart, 
  Menu, 
  X, 
  ChevronRight, 
  QrCode, 
  User, 
  LogOut, 
  Upload, 
  CheckCircle, 
  Clock, 
  CreditCard, 
  Smartphone, 
  ShieldCheck,
  Languages,
  Search,
  ArrowRight,
  MessageCircle,
  Image as ImageIcon
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Types ---

type Language = 'EN' | 'MM';

interface DataOption {
  gb: string;
  priceUSD: number;
  validity: string;
}

interface eSIMPlan {
  id: string;
  name: string;
  options: DataOption[];
  type: 'country' | 'region';
  location: string;
  image: string;
}

interface Order {
  id: string;
  planId: string;
  planName: string;
  data: string;
  validity: string;
  userEmail: string;
  status: 'Pending' | 'Completed' | 'Cancelled';
  qrImage?: string;
  paymentScreenshot?: string;
  timestamp: string;
  priceMMK: number;
}

// --- Constants ---

const EXCHANGE_RATE = 4200;
const ADMIN_EMAIL = 'Admin@kosoewin.com';
const ADMIN_PASSWORD = 'Admin@2027!#';

const PLANS: eSIMPlan[] = [
  // Countries
  { 
    id: 'th', name: 'Thailand 🇹🇭', type: 'country', location: 'Thailand', image: '',
    options: [
      { gb: '5GB', priceUSD: 5.9, validity: '7 Days' },
      { gb: '10GB', priceUSD: 8.9, validity: '15 Days' },
      { gb: '15GB', priceUSD: 12.9, validity: '30 Days' },
      { gb: '30GB', priceUSD: 19.9, validity: '30 Days' },
    ]
  },
  { 
    id: 'jp', name: 'Japan 🇯🇵', type: 'country', location: 'Japan', image: '',
    options: [
      { gb: '5GB', priceUSD: 12.9, validity: '7 Days' },
      { gb: '10GB', priceUSD: 19.9, validity: '15 Days' },
      { gb: '20GB', priceUSD: 32.9, validity: '30 Days' },
    ]
  },
  { 
    id: 'sg', name: 'Singapore 🇸🇬', type: 'country', location: 'Singapore', image: '',
    options: [
      { gb: '3GB', priceUSD: 7.5, validity: '5 Days' },
      { gb: '5GB', priceUSD: 12.5, validity: '7 Days' },
      { gb: '10GB', priceUSD: 18.9, validity: '15 Days' },
    ]
  },
  { 
    id: 'kr', name: 'South Korea 🇰🇷', type: 'country', location: 'Korea', image: '',
    options: [
      { gb: '5GB', priceUSD: 14.9, validity: '7 Days' },
      { gb: '10GB', priceUSD: 22.9, validity: '15 Days' },
      { gb: '20GB', priceUSD: 35.9, validity: '30 Days' },
    ]
  },
  { 
    id: 'vn', name: 'Vietnam 🇻🇳', type: 'country', location: 'Vietnam', image: '',
    options: [
      { gb: '5GB', priceUSD: 6.9, validity: '7 Days' },
      { gb: '10GB', priceUSD: 10.9, validity: '15 Days' },
      { gb: '20GB', priceUSD: 18.9, validity: '30 Days' },
    ]
  },
  { 
    id: 'my', name: 'Malaysia 🇲🇾', type: 'country', location: 'Malaysia', image: '',
    options: [
      { gb: '5GB', priceUSD: 8.5, validity: '7 Days' },
      { gb: '10GB', priceUSD: 14.5, validity: '15 Days' },
      { gb: '20GB', priceUSD: 24.5, validity: '30 Days' },
    ]
  },
  { 
    id: 'cn', name: 'China 🇨🇳', type: 'country', location: 'China', image: '',
    options: [
      { gb: '5GB', priceUSD: 15.9, validity: '7 Days' },
      { gb: '10GB', priceUSD: 25.9, validity: '15 Days' },
      { gb: '20GB', priceUSD: 42.9, validity: '30 Days' },
    ]
  },
  { 
    id: 'us', name: 'USA 🇺🇸', type: 'country', location: 'USA', image: '',
    options: [
      { gb: '5GB', priceUSD: 18.9, validity: '7 Days' },
      { gb: '10GB', priceUSD: 29.9, validity: '15 Days' },
      { gb: '20GB', priceUSD: 45.9, validity: '30 Days' },
    ]
  },
  { 
    id: 'uk', name: 'UK 🇬🇧', type: 'country', location: 'UK', image: '',
    options: [
      { gb: '5GB', priceUSD: 14.9, validity: '10 Days' },
      { gb: '10GB', priceUSD: 22.9, validity: '20 Days' },
      { gb: '20GB', priceUSD: 35.9, validity: '30 Days' },
    ]
  },
  { 
    id: 'fr', name: 'France 🇫🇷', type: 'country', location: 'France', image: '',
    options: [
      { gb: '5GB', priceUSD: 15.5, validity: '10 Days' },
      { gb: '10GB', priceUSD: 24.5, validity: '20 Days' },
      { gb: '20GB', priceUSD: 38.5, validity: '30 Days' },
    ]
  },
  { 
    id: 'de', name: 'Germany 🇩🇪', type: 'country', location: 'Germany', image: '',
    options: [
      { gb: '5GB', priceUSD: 15.5, validity: '10 Days' },
      { gb: '10GB', priceUSD: 24.5, validity: '20 Days' },
      { gb: '20GB', priceUSD: 38.5, validity: '30 Days' },
    ]
  },
  { 
    id: 'au', name: 'Australia 🇦🇺', type: 'country', location: 'Australia', image: '',
    options: [
      { gb: '5GB', priceUSD: 16.9, validity: '10 Days' },
      { gb: '10GB', priceUSD: 26.9, validity: '20 Days' },
      { gb: '20GB', priceUSD: 42.9, validity: '30 Days' },
    ]
  },
  { 
    id: 'tw', name: 'Taiwan 🇹🇼', type: 'country', location: 'Taiwan', image: '',
    options: [
      { gb: '5GB', priceUSD: 10.9, validity: '7 Days' },
      { gb: '10GB', priceUSD: 17.9, validity: '15 Days' },
      { gb: '20GB', priceUSD: 29.9, validity: '30 Days' },
    ]
  },
  { 
    id: 'hk', name: 'Hong Kong 🇭🇰', type: 'country', location: 'Hong Kong', image: '',
    options: [
      { gb: '5GB', priceUSD: 9.9, validity: '7 Days' },
      { gb: '10GB', priceUSD: 16.9, validity: '15 Days' },
      { gb: '20GB', priceUSD: 27.9, validity: '30 Days' },
    ]
  },
  { 
    id: 'ph', name: 'Philippines 🇵🇭', type: 'country', location: 'Philippines', image: '',
    options: [
      { gb: '5GB', priceUSD: 8.9, validity: '7 Days' },
      { gb: '10GB', priceUSD: 14.9, validity: '15 Days' },
      { gb: '20GB', priceUSD: 24.9, validity: '30 Days' },
    ]
  },
  { 
    id: 'id', name: 'Indonesia 🇮🇩', type: 'country', location: 'Indonesia', image: '',
    options: [
      { gb: '5GB', priceUSD: 7.9, validity: '7 Days' },
      { gb: '10GB', priceUSD: 12.9, validity: '15 Days' },
      { gb: '20GB', priceUSD: 21.9, validity: '30 Days' },
    ]
  },
  { 
    id: 'kh', name: 'Cambodia 🇰🇭', type: 'country', location: 'Cambodia', image: '',
    options: [
      { gb: '5GB', priceUSD: 7.9, validity: '7 Days' },
      { gb: '10GB', priceUSD: 12.9, validity: '15 Days' },
      { gb: '20GB', priceUSD: 21.9, validity: '30 Days' },
    ]
  },
  { 
    id: 'la', name: 'Laos 🇱🇦', type: 'country', location: 'Laos', image: '',
    options: [
      { gb: '5GB', priceUSD: 8.9, validity: '7 Days' },
      { gb: '10GB', priceUSD: 14.9, validity: '15 Days' },
      { gb: '20GB', priceUSD: 24.9, validity: '30 Days' },
    ]
  },
  { 
    id: 'in', name: 'India 🇮🇳', type: 'country', location: 'India', image: '',
    options: [
      { gb: '5GB', priceUSD: 15.9, validity: '10 Days' },
      { gb: '10GB', priceUSD: 24.9, validity: '20 Days' },
      { gb: '20GB', priceUSD: 39.9, validity: '30 Days' },
    ]
  },
  { 
    id: 'tr', name: 'Turkey 🇹🇷', type: 'country', location: 'Turkey', image: '',
    options: [
      { gb: '5GB', priceUSD: 12.9, validity: '10 Days' },
      { gb: '10GB', priceUSD: 19.9, validity: '20 Days' },
      { gb: '20GB', priceUSD: 32.9, validity: '30 Days' },
    ]
  },
  { 
    id: 'ae', name: 'UAE 🇦🇪', type: 'country', location: 'UAE', image: '',
    options: [
      { gb: '5GB', priceUSD: 19.9, validity: '7 Days' },
      { gb: '10GB', priceUSD: 32.9, validity: '15 Days' },
      { gb: '20GB', priceUSD: 49.9, validity: '30 Days' },
    ]
  },
  { 
    id: 'ca', name: 'Canada 🇨🇦', type: 'country', location: 'Canada', image: '',
    options: [
      { gb: '5GB', priceUSD: 19.9, validity: '10 Days' },
      { gb: '10GB', priceUSD: 32.9, validity: '20 Days' },
      { gb: '20GB', priceUSD: 52.9, validity: '30 Days' },
    ]
  },
  { 
    id: 'it', name: 'Italy 🇮🇹', type: 'country', location: 'Italy', image: '',
    options: [
      { gb: '5GB', priceUSD: 15.5, validity: '10 Days' },
      { gb: '10GB', priceUSD: 24.5, validity: '20 Days' },
      { gb: '20GB', priceUSD: 38.5, validity: '30 Days' },
    ]
  },
  { 
    id: 'es', name: 'Spain 🇪🇸', type: 'country', location: 'Spain', image: '',
    options: [
      { gb: '5GB', priceUSD: 15.5, validity: '10 Days' },
      { gb: '10GB', priceUSD: 24.5, validity: '20 Days' },
      { gb: '20GB', priceUSD: 38.5, validity: '30 Days' },
    ]
  },
  { 
    id: 'ch', name: 'Switzerland 🇨🇭', type: 'country', location: 'Switzerland', image: '',
    options: [
      { gb: '5GB', priceUSD: 18.9, validity: '10 Days' },
      { gb: '10GB', priceUSD: 29.9, validity: '20 Days' },
      { gb: '20GB', priceUSD: 45.9, validity: '30 Days' },
    ]
  },
  { 
    id: 'nz', name: 'New Zealand 🇳🇿', type: 'country', location: 'New Zealand', image: '',
    options: [
      { gb: '5GB', priceUSD: 17.9, validity: '10 Days' },
      { gb: '10GB', priceUSD: 28.9, validity: '20 Days' },
      { gb: '20GB', priceUSD: 44.9, validity: '30 Days' },
    ]
  },
  { 
    id: 'sa_country', name: 'Saudi Arabia 🇸🇦', type: 'country', location: 'Saudi Arabia', image: '',
    options: [
      { gb: '5GB', priceUSD: 22.9, validity: '10 Days' },
      { gb: '10GB', priceUSD: 35.9, validity: '20 Days' },
      { gb: '20GB', priceUSD: 55.9, validity: '30 Days' },
    ]
  },
  { 
    id: 'qa', name: 'Qatar 🇶🇦', type: 'country', location: 'Qatar', image: '',
    options: [
      { gb: '5GB', priceUSD: 22.9, validity: '10 Days' },
      { gb: '10GB', priceUSD: 35.9, validity: '20 Days' },
      { gb: '20GB', priceUSD: 55.9, validity: '30 Days' },
    ]
  },
  { 
    id: 'eg', name: 'Egypt 🇪🇬', type: 'country', location: 'Egypt', image: '',
    options: [
      { gb: '5GB', priceUSD: 24.9, validity: '10 Days' },
      { gb: '10GB', priceUSD: 38.9, validity: '20 Days' },
      { gb: '20GB', priceUSD: 58.9, validity: '30 Days' },
    ]
  },
  { 
    id: 'za', name: 'South Africa 🇿🇦', type: 'country', location: 'South Africa', image: '',
    options: [
      { gb: '5GB', priceUSD: 24.9, validity: '10 Days' },
      { gb: '10GB', priceUSD: 38.9, validity: '20 Days' },
      { gb: '20GB', priceUSD: 58.9, validity: '30 Days' },
    ]
  },
  { 
    id: 'br', name: 'Brazil 🇧🇷', type: 'country', location: 'Brazil', image: '',
    options: [
      { gb: '5GB', priceUSD: 25.9, validity: '10 Days' },
      { gb: '10GB', priceUSD: 39.9, validity: '20 Days' },
      { gb: '20GB', priceUSD: 59.9, validity: '30 Days' },
    ]
  },
  { 
    id: 'mx', name: 'Mexico 🇲🇽', type: 'country', location: 'Mexico', image: '',
    options: [
      { gb: '5GB', priceUSD: 22.9, validity: '10 Days' },
      { gb: '10GB', priceUSD: 35.9, validity: '20 Days' },
      { gb: '20GB', priceUSD: 55.9, validity: '30 Days' },
    ]
  },
  { 
    id: 'pt', name: 'Portugal 🇵🇹', type: 'country', location: 'Portugal', image: '',
    options: [
      { gb: '5GB', priceUSD: 15.5, validity: '10 Days' },
      { gb: '10GB', priceUSD: 24.5, validity: '20 Days' },
      { gb: '20GB', priceUSD: 38.5, validity: '30 Days' },
    ]
  },
  { 
    id: 'gr', name: 'Greece 🇬🇷', type: 'country', location: 'Greece', image: '',
    options: [
      { gb: '5GB', priceUSD: 15.5, validity: '10 Days' },
      { gb: '10GB', priceUSD: 24.5, validity: '20 Days' },
      { gb: '20GB', priceUSD: 38.5, validity: '30 Days' },
    ]
  },
  { 
    id: 'nl', name: 'Netherlands 🇳🇱', type: 'country', location: 'Netherlands', image: '',
    options: [
      { gb: '5GB', priceUSD: 15.5, validity: '10 Days' },
      { gb: '10GB', priceUSD: 24.5, validity: '20 Days' },
      { gb: '20GB', priceUSD: 38.5, validity: '30 Days' },
    ]
  },
  { 
    id: 'be', name: 'Belgium 🇧🇪', type: 'country', location: 'Belgium', image: '',
    options: [
      { gb: '5GB', priceUSD: 15.5, validity: '10 Days' },
      { gb: '10GB', priceUSD: 24.5, validity: '20 Days' },
      { gb: '20GB', priceUSD: 38.5, validity: '30 Days' },
    ]
  },
  { 
    id: 'at', name: 'Austria 🇦🇹', type: 'country', location: 'Austria', image: '',
    options: [
      { gb: '5GB', priceUSD: 15.5, validity: '10 Days' },
      { gb: '10GB', priceUSD: 24.5, validity: '20 Days' },
      { gb: '20GB', priceUSD: 38.5, validity: '30 Days' },
    ]
  },
  { 
    id: 'se', name: 'Sweden 🇸🇪', type: 'country', location: 'Sweden', image: '',
    options: [
      { gb: '5GB', priceUSD: 15.5, validity: '10 Days' },
      { gb: '10GB', priceUSD: 24.5, validity: '20 Days' },
      { gb: '20GB', priceUSD: 38.5, validity: '30 Days' },
    ]
  },
  { 
    id: 'no', name: 'Norway 🇳🇴', type: 'country', location: 'Norway', image: '',
    options: [
      { gb: '5GB', priceUSD: 15.5, validity: '10 Days' },
      { gb: '10GB', priceUSD: 24.5, validity: '20 Days' },
      { gb: '20GB', priceUSD: 38.5, validity: '30 Days' },
    ]
  },
  { 
    id: 'dk', name: 'Denmark 🇩🇰', type: 'country', location: 'Denmark', image: '',
    options: [
      { gb: '5GB', priceUSD: 15.5, validity: '10 Days' },
      { gb: '10GB', priceUSD: 24.5, validity: '20 Days' },
      { gb: '20GB', priceUSD: 38.5, validity: '30 Days' },
    ]
  },
  { 
    id: 'fi', name: 'Finland 🇫🇮', type: 'country', location: 'Finland', image: '',
    options: [
      { gb: '5GB', priceUSD: 15.5, validity: '10 Days' },
      { gb: '10GB', priceUSD: 24.5, validity: '20 Days' },
      { gb: '20GB', priceUSD: 38.5, validity: '30 Days' },
    ]
  },
  { 
    id: 'ie', name: 'Ireland 🇮🇪', type: 'country', location: 'Ireland', image: '',
    options: [
      { gb: '5GB', priceUSD: 15.5, validity: '10 Days' },
      { gb: '10GB', priceUSD: 24.5, validity: '20 Days' },
      { gb: '20GB', priceUSD: 38.5, validity: '30 Days' },
    ]
  },
  { 
    id: 'pl', name: 'Poland 🇵🇱', type: 'country', location: 'Poland', image: '',
    options: [
      { gb: '5GB', priceUSD: 14.5, validity: '10 Days' },
      { gb: '10GB', priceUSD: 22.5, validity: '20 Days' },
      { gb: '20GB', priceUSD: 35.5, validity: '30 Days' },
    ]
  },
  { 
    id: 'cz', name: 'Czech Republic 🇨🇿', type: 'country', location: 'Czech Republic', image: '',
    options: [
      { gb: '5GB', priceUSD: 14.5, validity: '10 Days' },
      { gb: '10GB', priceUSD: 22.5, validity: '20 Days' },
      { gb: '20GB', priceUSD: 35.5, validity: '30 Days' },
    ]
  },
  { 
    id: 'hu', name: 'Hungary 🇭🇺', type: 'country', location: 'Hungary', image: '',
    options: [
      { gb: '5GB', priceUSD: 14.5, validity: '10 Days' },
      { gb: '10GB', priceUSD: 22.5, validity: '20 Days' },
      { gb: '20GB', priceUSD: 35.5, validity: '30 Days' },
    ]
  },
  { 
    id: 'ar', name: 'Argentina 🇦🇷', type: 'country', location: 'Argentina', image: '',
    options: [
      { gb: '5GB', priceUSD: 25.9, validity: '10 Days' },
      { gb: '10GB', priceUSD: 39.9, validity: '20 Days' },
      { gb: '20GB', priceUSD: 59.9, validity: '30 Days' },
    ]
  },
  { 
    id: 'cl', name: 'Chile 🇨🇱', type: 'country', location: 'Chile', image: '',
    options: [
      { gb: '5GB', priceUSD: 25.9, validity: '10 Days' },
      { gb: '10GB', priceUSD: 39.9, validity: '20 Days' },
      { gb: '20GB', priceUSD: 59.9, validity: '30 Days' },
    ]
  },
  { 
    id: 'co', name: 'Colombia 🇨🇴', type: 'country', location: 'Colombia', image: '',
    options: [
      { gb: '5GB', priceUSD: 25.9, validity: '10 Days' },
      { gb: '10GB', priceUSD: 39.9, validity: '20 Days' },
      { gb: '20GB', priceUSD: 59.9, validity: '30 Days' },
    ]
  },
  { 
    id: 'pe', name: 'Peru 🇵🇪', type: 'country', location: 'Peru', image: '',
    options: [
      { gb: '5GB', priceUSD: 25.9, validity: '10 Days' },
      { gb: '10GB', priceUSD: 39.9, validity: '20 Days' },
      { gb: '20GB', priceUSD: 59.9, validity: '30 Days' },
    ]
  },
  { 
    id: 'ma', name: 'Morocco 🇲🇦', type: 'country', location: 'Morocco', image: '',
    options: [
      { gb: '5GB', priceUSD: 24.9, validity: '10 Days' },
      { gb: '10GB', priceUSD: 38.9, validity: '20 Days' },
      { gb: '20GB', priceUSD: 58.9, validity: '30 Days' },
    ]
  },
  { 
    id: 'lk', name: 'Sri Lanka 🇱🇰', type: 'country', location: 'Sri Lanka', image: '',
    options: [
      { gb: '5GB', priceUSD: 12.9, validity: '7 Days' },
      { gb: '10GB', priceUSD: 19.9, validity: '15 Days' },
      { gb: '20GB', priceUSD: 32.9, validity: '30 Days' },
    ]
  },
  { 
    id: 'mv', name: 'Maldives 🇲🇻', type: 'country', location: 'Maldives', image: '',
    options: [
      { gb: '5GB', priceUSD: 19.9, validity: '7 Days' },
      { gb: '10GB', priceUSD: 32.9, validity: '15 Days' },
      { gb: '20GB', priceUSD: 49.9, validity: '30 Days' },
    ]
  },
  
  // Regions
  { 
    id: 'sea', name: 'South East Asia 🌏', type: 'region', location: 'SEA (5 Countries)', image: '',
    options: [
      { gb: '5GB', priceUSD: 12.9, validity: '7 Days' },
      { gb: '10GB', priceUSD: 19.9, validity: '15 Days' },
      { gb: '20GB', priceUSD: 32.9, validity: '30 Days' },
      { gb: '50GB', priceUSD: 65.9, validity: '30 Days' },
    ]
  },
  { 
    id: 'asia', name: 'Asia 🌏', type: 'region', location: 'Asia (11 Countries)', image: '',
    options: [
      { gb: '5GB', priceUSD: 15.9, validity: '7 Days' },
      { gb: '10GB', priceUSD: 25.9, validity: '15 Days' },
      { gb: '20GB', priceUSD: 42.9, validity: '30 Days' },
    ]
  },
  { 
    id: 'eu', name: 'Europe 🇪🇺', type: 'region', location: 'Europe (33 Countries)', image: '',
    options: [
      { gb: '5GB', priceUSD: 15.9, validity: '10 Days' },
      { gb: '10GB', priceUSD: 24.9, validity: '20 Days' },
      { gb: '20GB', priceUSD: 39.9, validity: '30 Days' },
    ]
  },
  { 
    id: 'na', name: 'North America 🌎', type: 'region', location: 'North America (6 Countries)', image: '',
    options: [
      { gb: '5GB', priceUSD: 22.9, validity: '10 Days' },
      { gb: '10GB', priceUSD: 35.9, validity: '20 Days' },
      { gb: '20GB', priceUSD: 55.9, validity: '30 Days' },
    ]
  },
  { 
    id: 'sa', name: 'South America 🌎', type: 'region', location: 'South America (9 Countries)', image: '',
    options: [
      { gb: '5GB', priceUSD: 25.9, validity: '10 Days' },
      { gb: '10GB', priceUSD: 39.9, validity: '20 Days' },
      { gb: '20GB', priceUSD: 59.9, validity: '30 Days' },
    ]
  },
  { 
    id: 'me', name: 'Middle East 🌍', type: 'region', location: 'Middle East (6 Countries)', image: '',
    options: [
      { gb: '5GB', priceUSD: 24.9, validity: '10 Days' },
      { gb: '10GB', priceUSD: 38.9, validity: '20 Days' },
      { gb: '20GB', priceUSD: 58.9, validity: '30 Days' },
    ]
  },
  { 
    id: 'oc', name: 'Oceania 🇦🇺', type: 'region', location: 'Oceania (2 Countries)', image: '',
    options: [
      { gb: '5GB', priceUSD: 18.9, validity: '10 Days' },
      { gb: '10GB', priceUSD: 29.9, validity: '20 Days' },
      { gb: '20GB', priceUSD: 45.9, validity: '30 Days' },
    ]
  },
  { 
    id: 'global', name: 'Global 🌐', type: 'region', location: 'Global (156 Countries)', image: '',
    options: [
      { gb: '5GB', priceUSD: 29.9, validity: '15 Days' },
      { gb: '10GB', priceUSD: 49.9, validity: '30 Days' },
      { gb: '20GB', priceUSD: 79.9, validity: '30 Days' },
    ]
  },
];

const TRANSLATIONS = {
  EN: {
    heroTitle: 'Best eSIM Choice for Travelers',
    heroSubtitle: 'GLOBAL ESIM TRAVEL E-SIM',
    country: 'Country',
    region: 'Region',
    buyNow: 'Buy Now',
    myESIMs: 'My eSIMs',
    admin: 'Admin',
    login: 'Login',
    logout: 'Logout',
    cart: 'Cart',
    checkout: 'Checkout',
    paymentMethod: 'Payment Method',
    localPayment: 'Local Payment',
    international: 'International',
    howToActivate: 'How to Activate',
    step1: 'Verify #06#',
    step2: 'Select Plan',
    step3: 'Install',
    step4: 'Start',
    step1Desc: 'Dial *#06# to check if your device is eSIM compatible.',
    step2Desc: 'Choose your destination and preferred data plan.',
    step3Desc: 'Scan the QR code sent to your email or dashboard.',
    step4Desc: 'Turn on data roaming and enjoy your trip!',
    orderPending: 'Order Pending',
    orderCompleted: 'Order Completed',
    uploadQR: 'Upload QR',
    approve: 'Approve',
    total: 'Total',
  },
  MM: {
    heroTitle: 'ခရီးသွားများအတွက် အကောင်းဆုံး eSIM',
    heroSubtitle: 'GLOBAL ESIM TRAVEL E-SIM',
    country: 'နိုင်ငံအလိုက်',
    region: 'ဒေသအလိုက်',
    buyNow: 'အခုဝယ်မည်',
    myESIMs: 'ကျွန်ုပ်၏ eSIM များ',
    admin: 'အက်ဒမင်',
    login: 'လော့ဂ်အင်',
    logout: 'ထွက်မည်',
    cart: 'ခြင်းတောင်း',
    checkout: 'ငွေရှင်းမည်',
    paymentMethod: 'ငွေပေးချေမှုစနစ်',
    localPayment: 'ပြည်တွင်းငွေပေးချေမှု',
    international: 'နိုင်ငံတကာ',
    howToActivate: 'အသုံးပြုပုံ လမ်းညွှန်',
    step1: '#06# စစ်ဆေးပါ',
    step2: 'အစီအစဉ်ရွေးချယ်ပါ',
    step3: 'ထည့်သွင်းပါ',
    step4: 'စတင်ပါ',
    step1Desc: 'သင့်ဖုန်းသည် eSIM ရမရ သိရန် *#06# ကိုနှိပ်ပါ။',
    step2Desc: 'သွားမည့်နေရာနှင့် ဒေတာပမာဏကို ရွေးချယ်ပါ။',
    step3Desc: 'QR ကုဒ်ကို စကင်ဖတ်၍ ထည့်သွင်းပါ။',
    step4Desc: 'Data Roaming ကိုဖွင့်၍ အင်တာနက် စတင်သုံးစွဲပါ။',
    orderPending: 'စောင့်ဆိုင်းဆဲ',
    orderCompleted: 'အောင်မြင်သည်',
    uploadQR: 'QR တင်မည်',
    approve: 'အတည်ပြုမည်',
    total: 'စုစုပေါင်း',
  }
};

// --- Contexts ---

const AppContext = createContext<{
  lang: Language;
  setLang: (l: Language) => void;
  user: { email: string; role: 'admin' | 'user' } | null;
  setUser: (u: any) => void;
  orders: Order[];
  setOrders: (o: Order[]) => void;
  cart: { plan: eSIMPlan; selectedOption: DataOption }[];
  addToCart: (p: eSIMPlan, o: DataOption) => void;
  removeFromCart: (idx: number) => void;
  clearCart: () => void;
  notify: (msg: string, type?: 'success' | 'error' | 'info') => void;
}>({} as any);

// --- Notification System ---

const NotificationSystem = () => {
  const [notifications, setNotifications] = useState<{ id: number; msg: string; type: string }[]>([]);

  // Expose notify to window for global access if needed, but we'll use context
  useEffect(() => {
    const handleNotify = (e: any) => {
      const { msg, type } = e.detail;
      const id = Date.now();
      setNotifications(prev => [...prev, { id, msg, type: type || 'success' }]);
      setTimeout(() => {
        setNotifications(prev => prev.filter(n => n.id !== id));
      }, 3000);
    };
    window.addEventListener('app-notify', handleNotify);
    return () => window.removeEventListener('app-notify', handleNotify);
  }, []);

  return (
    <div className="fixed top-20 right-4 z-[100] flex flex-col gap-3 pointer-events-none">
      <AnimatePresence>
        {notifications.map(n => (
          <motion.div
            key={n.id}
            initial={{ opacity: 0, x: 50, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 20, scale: 0.9 }}
            className={`px-6 py-4 rounded-2xl shadow-2xl border flex items-center gap-3 pointer-events-auto min-w-[300px] ${
              n.type === 'success' ? 'bg-white border-green-100 text-green-800' :
              n.type === 'error' ? 'bg-white border-red-100 text-red-800' :
              'bg-white border-blue-100 text-blue-800'
            }`}
          >
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
              n.type === 'success' ? 'bg-green-50 text-green-600' :
              n.type === 'error' ? 'bg-red-50 text-red-600' :
              'bg-blue-50 text-blue-600'
            }`}>
              {n.type === 'success' ? <CheckCircle size={20} /> : n.type === 'error' ? <X size={20} /> : <ShieldCheck size={20} />}
            </div>
            <div className="flex-1">
              <p className="font-bold text-sm">{n.msg}</p>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};

// --- Components ---

const Navbar = () => {
  const { lang, setLang, user, setUser, cart } = useContext(AppContext);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();
  const t = TRANSLATIONS[lang];

  return (
    <nav className="fixed top-0 left-0 right-0 bg-white/90 backdrop-blur-md z-50 border-bottom border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white group-hover:rotate-12 transition-transform">
            <Globe size={24} />
          </div>
          <span className="text-xl font-bold text-blue-900 tracking-tight">Global <span className="text-orange-500">eSIM</span></span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          <Link to="/" className="text-gray-600 hover:text-blue-600 font-medium transition-colors">Home</Link>
          <Link to="/my-esims" className="text-gray-600 hover:text-blue-600 font-medium transition-colors">{t.myESIMs}</Link>
          {user && (
            <Link to="/profile" className="text-gray-600 hover:text-blue-600 font-medium transition-colors">Profile</Link>
          )}
          {user?.role === 'admin' && (
            <Link to="/admin" className="text-gray-600 hover:text-blue-600 font-medium transition-colors">{t.admin}</Link>
          )}
        </div>

        <div className="flex items-center gap-4">
          <button 
            onClick={() => setLang(lang === 'EN' ? 'MM' : 'EN')}
            className="flex items-center gap-1 px-3 py-1.5 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors text-sm font-semibold"
          >
            <Languages size={16} />
            {lang}
          </button>

          <Link to="/cart" className="relative p-2 text-gray-600 hover:text-blue-600 transition-colors">
            <ShoppingCart size={24} />
            {cart.length > 0 && (
              <span className="absolute top-0 right-0 bg-orange-500 text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full border-2 border-white">
                {cart.length}
              </span>
            )}
          </Link>

          {user ? (
            <button onClick={() => { setUser(null); navigate('/'); }} className="hidden md:flex items-center gap-2 text-gray-600 hover:text-red-500 transition-colors">
              <LogOut size={20} />
            </button>
          ) : (
            <Link to="/login" className="hidden md:flex items-center gap-2 text-gray-600 hover:text-blue-600 transition-colors">
              <User size={20} />
            </Link>
          )}

          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden p-2 text-gray-600">
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-gray-100 overflow-hidden"
          >
            <div className="flex flex-col p-4 gap-4">
              <Link to="/" onClick={() => setIsMenuOpen(false)} className="text-lg font-medium text-gray-700">Home</Link>
              <Link to="/my-esims" onClick={() => setIsMenuOpen(false)} className="text-lg font-medium text-gray-700">{t.myESIMs}</Link>
              {user && <Link to="/profile" onClick={() => setIsMenuOpen(false)} className="text-lg font-medium text-gray-700">Profile</Link>}
              {user?.role === 'admin' && (
                <Link to="/admin" onClick={() => setIsMenuOpen(false)} className="text-lg font-medium text-gray-700">{t.admin}</Link>
              )}
              {!user && <Link to="/login" onClick={() => setIsMenuOpen(false)} className="text-lg font-medium text-gray-700">{t.login}</Link>}
              {user && <button onClick={() => { setUser(null); setIsMenuOpen(false); }} className="text-left text-lg font-medium text-red-500">{t.logout}</button>}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  const { lang } = useContext(AppContext);
  const t = TRANSLATIONS[lang];

  return (
    <div className="relative h-[600px] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1488085061387-422e29b40080?auto=format&fit=crop&q=80&w=2000" 
          alt="Travel background" 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/80 to-blue-900/40" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 text-center text-white">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-block px-4 py-1.5 bg-orange-500 text-white text-sm font-bold rounded-full mb-6 tracking-wider uppercase">
            {t.heroSubtitle}
          </span>
          <h1 className="text-5xl md:text-7xl font-extrabold mb-6 leading-tight">
            {t.heroTitle}
          </h1>
          <p className="text-xl md:text-2xl text-blue-50 mb-10 max-w-2xl mx-auto font-light">
            Stay connected anywhere in the world with our high-speed digital SIM cards. No physical SIM needed.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button className="w-full sm:w-auto px-8 py-4 bg-orange-500 hover:bg-orange-600 text-white font-bold rounded-2xl transition-all transform hover:scale-105 shadow-lg shadow-orange-500/20">
              Explore Plans
            </button>
            <button className="w-full sm:w-auto px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white font-bold rounded-2xl transition-all border border-white/30">
              How it works
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

const PlanCard = ({ plan }: { plan: eSIMPlan, key?: string }) => {
  const { lang, addToCart } = useContext(AppContext);
  const [selectedIdx, setSelectedIdx] = useState(0);
  const navigate = useNavigate();
  const t = TRANSLATIONS[lang];
  const option = plan.options[selectedIdx];

  return (
    <motion.div 
      whileHover={{ y: -5 }}
      className="bg-white rounded-3xl overflow-hidden shadow-lg shadow-gray-200/50 border border-gray-100 flex flex-col p-6"
    >
      <div className="flex items-center justify-between mb-4">
        <div className="px-3 py-1 bg-blue-50 rounded-full text-[10px] font-bold text-blue-600 uppercase">
          {plan.location}
        </div>
        <Globe size={20} className="text-blue-100" />
      </div>
      <h3 className="text-2xl font-bold text-blue-900 mb-4">{plan.name}</h3>
      
      <div className="grid grid-cols-2 gap-2 mb-6">
        {plan.options.map((opt, idx) => (
          <button
            key={idx}
            onClick={() => setSelectedIdx(idx)}
            className={`py-2 px-3 rounded-xl text-xs font-bold transition-all border ${
              selectedIdx === idx 
                ? 'bg-blue-600 border-blue-600 text-white shadow-md shadow-blue-200' 
                : 'bg-white border-gray-100 text-gray-500 hover:border-blue-200'
            }`}
          >
            {opt.gb}
          </button>
        ))}
      </div>

      <div className="flex items-center gap-4 mb-6 text-sm text-gray-500">
        <div className="flex items-center gap-1">
          <CheckCircle size={16} className="text-green-500" />
          {option.gb}
        </div>
        <div className="flex items-center gap-1">
          <Clock size={16} className="text-blue-500" />
          {option.validity}
        </div>
      </div>

      <div className="mt-auto flex items-center justify-between pt-4 border-t border-gray-50">
        <div>
          <span className="text-2xl font-black text-blue-900">${option.priceUSD}</span>
          <span className="text-xs text-gray-400 ml-1">USD</span>
        </div>
        <button 
          onClick={() => {
            addToCart(plan, option);
            navigate('/cart');
          }}
          className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl transition-colors flex items-center gap-2"
        >
          {t.buyNow}
          <ChevronRight size={18} />
        </button>
      </div>
    </motion.div>
  );
};

const Home = () => {
  const { lang } = useContext(AppContext);
  const [activeTab, setActiveTab] = useState<'country' | 'region'>('country');
  const [searchQuery, setSearchQuery] = useState('');
  const t = TRANSLATIONS[lang];

  const filteredPlans = PLANS.filter(p => {
    const matchesTab = p.type === activeTab;
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         p.location.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTab && matchesSearch;
  });

  const popularCountries = [
    { name: 'Thailand', flag: '🇹🇭' },
    { name: 'Japan', flag: '🇯🇵' },
    { name: 'Singapore', flag: '🇸🇬' },
    { name: 'Korea', flag: '🇰🇷' },
    { name: 'Vietnam', flag: '🇻🇳' },
    { name: 'Malaysia', flag: '🇲🇾' },
    { name: 'China', flag: '🇨🇳' },
    { name: 'USA', flag: '🇺🇸' },
    { name: 'UK', flag: '🇬🇧' },
    { name: 'France', flag: '🇫🇷' },
    { name: 'Australia', flag: '🇦🇺' },
    { name: 'Taiwan', flag: '🇹🇼' },
    { name: 'Germany', flag: '🇩🇪' },
    { name: 'Italy', flag: '🇮🇹' },
    { name: 'UAE', flag: '🇦🇪' },
  ];

  return (
    <div className="pt-16">
      <Hero />
      
      <div className="max-w-7xl mx-auto px-4 py-20">
        <div className="flex flex-col md:flex-row items-center justify-between mb-12 gap-6">
          <div className="text-center md:text-left">
            <h2 className="text-3xl md:text-4xl font-black text-blue-900 mb-2">
              {activeTab === 'country' ? 'Select Your Destination' : 'Explore Regions'}
            </h2>
            <p className="text-gray-500">
              {activeTab === 'country' 
                ? 'Choose a country to see available eSIM plans' 
                : 'Select a region for multi-country coverage'}
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row items-center gap-4 w-full md:w-auto">
            <div className="relative w-full sm:w-80">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input 
                type="text" 
                placeholder={activeTab === 'country' ? "Search country (e.g. Japan)..." : "Search region..."}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12 pr-10 py-3.5 bg-gray-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all w-full border border-transparent focus:bg-white"
              />
              {searchQuery && (
                <button 
                  onClick={() => setSearchQuery('')}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  <X size={16} />
                </button>
              )}
            </div>
            <div className="flex p-1.5 bg-gray-100 rounded-2xl w-full sm:w-auto">
              <button 
                onClick={() => { setActiveTab('country'); setSearchQuery(''); }}
                className={`flex-1 sm:flex-none px-8 py-2.5 rounded-xl font-bold transition-all text-sm ${activeTab === 'country' ? 'bg-white text-blue-600 shadow-md' : 'text-gray-500 hover:text-gray-700'}`}
              >
                {t.country}
              </button>
              <button 
                onClick={() => { setActiveTab('region'); setSearchQuery(''); }}
                className={`flex-1 sm:flex-none px-8 py-2.5 rounded-xl font-bold transition-all text-sm ${activeTab === 'region' ? 'bg-white text-blue-600 shadow-md' : 'text-gray-500 hover:text-gray-700'}`}
              >
                {t.region}
              </button>
            </div>
          </div>
        </div>

        {activeTab === 'country' && (
          <div className="mb-12">
            <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-4">Popular Countries</h3>
            <div className="flex flex-wrap gap-3">
              {popularCountries.map((c, i) => (
                <button
                  key={i}
                  onClick={() => setSearchQuery(c.name)}
                  className={`px-5 py-2.5 rounded-full border text-sm font-bold transition-all ${
                    searchQuery.toLowerCase() === c.name.toLowerCase()
                      ? 'bg-blue-600 border-blue-600 text-white shadow-lg shadow-blue-200'
                      : 'bg-white border-gray-100 text-gray-600 hover:border-blue-200 hover:text-blue-600'
                  }`}
                >
                  <span className="mr-2">{c.flag}</span>
                  {c.name}
                </button>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'region' && (
          <div className="mb-12">
            <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-4">Explore Regions</h3>
            <div className="flex flex-wrap gap-3">
              {['Asia', 'Europe', 'North America', 'South America', 'Middle East', 'Oceania', 'Global'].map((r, i) => (
                <button
                  key={i}
                  onClick={() => setSearchQuery(r)}
                  className={`px-5 py-2.5 rounded-full border text-sm font-bold transition-all ${
                    searchQuery.toLowerCase() === r.toLowerCase()
                      ? 'bg-blue-600 border-blue-600 text-white shadow-lg shadow-blue-200'
                      : 'bg-white border-gray-100 text-gray-600 hover:border-blue-200 hover:text-blue-600'
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>
          </div>
        )}

        {filteredPlans.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPlans.map(plan => (
              <PlanCard key={plan.id} plan={plan} />
            ))}
          </div>
        ) : (
          <div className="py-20 text-center bg-gray-50 rounded-3xl border border-dashed border-gray-200">
            <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6 text-gray-400">
              <Search size={32} />
            </div>
            <h3 className="text-xl font-bold text-blue-900 mb-2">No plans found</h3>
            <p className="text-gray-500 mb-8">We couldn't find any plans matching "{searchQuery}"</p>
            <button 
              onClick={() => setSearchQuery('')}
              className="px-8 py-3 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition-colors"
            >
              Clear Search
            </button>
          </div>
        )}
      </div>

      {/* Activation Guide */}
      <div className="bg-blue-900 py-24 text-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black mb-4">{t.howToActivate}</h2>
            <p className="text-blue-200 max-w-xl mx-auto">Get connected in minutes with our simple activation process.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { icon: <Smartphone />, title: t.step1, desc: t.step1Desc },
              { icon: <Search />, title: t.step2, desc: t.step2Desc },
              { icon: <QrCode />, title: t.step3, desc: t.step3Desc },
              { icon: <ArrowRight />, title: t.step4, desc: t.step4Desc },
            ].map((step, i) => (
              <div key={i} className="relative text-center group">
                <div className="w-20 h-20 bg-white/10 rounded-3xl flex items-center justify-center mx-auto mb-6 group-hover:bg-orange-500 transition-colors duration-500">
                  {React.cloneElement(step.icon as React.ReactElement, { size: 32 })}
                </div>
                <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                <p className="text-blue-200 text-sm leading-relaxed">{step.desc}</p>
                {i < 3 && (
                  <div className="hidden md:block absolute top-10 left-[60%] w-full h-[2px] bg-white/10 z-0" />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const Cart = () => {
  const { lang, cart, removeFromCart, clearCart, setOrders, orders, user, notify } = useContext(AppContext);
  const [screenshot, setScreenshot] = useState<File | null>(null);
  const navigate = useNavigate();
  const t = TRANSLATIONS[lang];

  const totalUSD = cart.reduce((sum, item) => sum + item.selectedOption.priceUSD, 0);
  const totalMMK = totalUSD * EXCHANGE_RATE;

  const handleCheckout = () => {
    if (!user) {
      navigate('/login');
      return;
    }

    if (!screenshot) {
      alert('Please upload your payment screenshot first.');
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      const base64Screenshot = reader.result as string;
      const newOrders: Order[] = cart.map(item => ({
        id: Math.random().toString(36).substr(2, 9).toUpperCase(),
        planId: item.plan.id,
        planName: item.plan.name,
        data: item.selectedOption.gb,
        validity: item.selectedOption.validity,
        userEmail: user.email,
        status: 'Pending',
        paymentScreenshot: base64Screenshot,
        timestamp: new Date().toISOString(),
        priceMMK: item.selectedOption.priceUSD * EXCHANGE_RATE
      }));

      setOrders(prev => [...prev, ...newOrders]);
      clearCart();
      notify('Order placed successfully! Admin will verify soon.', 'success');
      navigate('/my-esims');
    };
    reader.readAsDataURL(screenshot);
  };

  if (cart.length === 0) {
    return (
      <div className="pt-32 pb-20 max-w-7xl mx-auto px-4 text-center">
        <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6 text-gray-400">
          <ShoppingCart size={48} />
        </div>
        <h2 className="text-2xl font-bold text-blue-900 mb-4">Your cart is empty</h2>
        <Link to="/" className="inline-block px-8 py-3 bg-blue-600 text-white font-bold rounded-xl">Start Shopping</Link>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-20 max-w-7xl mx-auto px-4">
      <h2 className="text-3xl font-black text-blue-900 mb-10">{t.cart}</h2>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-6">
          {cart.map((item, idx) => (
            <div key={idx} className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm flex items-center justify-between">
              <div className="flex items-center gap-6">
                <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600 font-bold text-xl">
                  {item.plan.name.split(' ').pop()}
                </div>
                <div>
                  <h3 className="font-bold text-blue-900">{item.plan.name}</h3>
                  <p className="text-sm text-gray-500">{item.selectedOption.gb} • {item.selectedOption.validity}</p>
                </div>
              </div>
              <div className="flex items-center gap-8">
                <span className="font-bold text-blue-900">${item.selectedOption.priceUSD}</span>
                <button onClick={() => removeFromCart(idx)} className="text-gray-400 hover:text-red-500 transition-colors">
                  <X size={20} />
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="space-y-8">
          <div className="bg-blue-50 p-8 rounded-3xl border border-blue-100">
            <h3 className="text-xl font-bold text-blue-900 mb-6">Order Summary</h3>
            <div className="space-y-4 mb-8">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal</span>
                <span>${totalUSD}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Exchange Rate</span>
                <span>1 USD = {EXCHANGE_RATE} MMK</span>
              </div>
              <div className="pt-4 border-t border-blue-200 flex justify-between items-end">
                <span className="font-bold text-blue-900">{t.total}</span>
                <div className="text-right">
                  <div className="text-2xl font-black text-blue-900">{totalMMK.toLocaleString()} MMK</div>
                  <div className="text-sm text-blue-600">${totalUSD} USD</div>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="p-4 bg-white rounded-2xl border border-blue-100">
                <div className="flex items-center gap-3 mb-2">
                  <Smartphone className="text-orange-500" size={20} />
                  <span className="font-bold text-sm text-blue-900">{t.localPayment}</span>
                </div>
                <p className="text-xs text-gray-500 mb-1">KBZ Pay / Wave Pay</p>
                <p className="text-sm font-bold text-blue-900">09951231845 (Ko Soe Win)</p>
              </div>

              <div className="p-4 bg-white/50 rounded-2xl border border-dashed border-gray-300 opacity-60">
                <div className="flex items-center gap-3 mb-2">
                  <CreditCard className="text-gray-400" size={20} />
                  <span className="font-bold text-sm text-gray-400">{t.international}</span>
                </div>
                <p className="text-[10px] text-gray-400">Visa, Mastercard, Binance Pay (Coming Soon)</p>
              </div>
            </div>

            <div className="bg-gray-50 p-8 rounded-3xl border border-gray-100">
              <h3 className="font-bold text-blue-900 mb-6">Payment Screenshot</h3>
              <div className="space-y-4">
                <div className="relative">
                  <input 
                    type="file" 
                    id="screenshot-upload"
                    className="hidden" 
                    accept="image/*"
                    onChange={(e) => setScreenshot(e.target.files?.[0] || null)}
                  />
                  <label 
                    htmlFor="screenshot-upload"
                    className={`flex flex-col items-center justify-center gap-3 p-8 border-2 border-dashed rounded-2xl cursor-pointer transition-all ${screenshot ? 'border-green-500 bg-green-50' : 'border-gray-200 hover:border-blue-400 bg-white'}`}
                  >
                    {screenshot ? (
                      <>
                        <CheckCircle className="text-green-500" size={32} />
                        <span className="text-sm font-bold text-green-600">{screenshot.name}</span>
                      </>
                    ) : (
                      <>
                        <Upload className="text-gray-400" size={32} />
                        <span className="text-sm font-medium text-gray-500">Click to upload payment screenshot</span>
                      </>
                    )}
                  </label>
                </div>
              </div>
            </div>

            <button 
              onClick={handleCheckout}
              className="w-full mt-8 py-4 bg-orange-500 hover:bg-orange-600 text-white font-bold rounded-2xl transition-all shadow-lg shadow-orange-500/20"
            >
              {t.checkout}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const Profile = () => {
  const { user, orders } = useContext(AppContext);
  const myOrders = orders.filter(o => o.userEmail === user?.email);
  const completedOrders = myOrders.filter(o => o.status === 'Completed');

  return (
    <div className="pt-32 pb-20 max-w-3xl mx-auto px-4">
      <div className="bg-white rounded-3xl border border-gray-100 shadow-xl overflow-hidden">
        <div className="bg-blue-600 p-10 text-white text-center">
          <div className="w-24 h-24 bg-white/20 backdrop-blur-md rounded-3xl flex items-center justify-center mx-auto mb-4 border border-white/30">
            <User size={48} />
          </div>
          <h2 className="text-2xl font-black">{user?.email.split('@')[0]}</h2>
          <p className="text-blue-100 text-sm">{user?.email}</p>
          <div className="mt-4 inline-block px-4 py-1 bg-white/10 rounded-full text-xs font-bold uppercase tracking-wider">
            {user?.role} Account
          </div>
        </div>
        
        <div className="p-10">
          <div className="grid grid-cols-2 gap-6 mb-10">
            <div className="p-6 bg-gray-50 rounded-2xl border border-gray-100 text-center">
              <div className="text-2xl font-black text-blue-900">{myOrders.length}</div>
              <div className="text-xs text-gray-400 font-bold uppercase mt-1">Total Orders</div>
            </div>
            <div className="p-6 bg-gray-50 rounded-2xl border border-gray-100 text-center">
              <div className="text-2xl font-black text-green-600">{completedOrders.length}</div>
              <div className="text-xs text-gray-400 font-bold uppercase mt-1">Active eSIMs</div>
            </div>
          </div>

          <div className="space-y-6">
            <h3 className="font-bold text-blue-900 flex items-center gap-2">
              <ShieldCheck size={20} className="text-blue-600" />
              Account Security
            </h3>
            <div className="p-4 bg-blue-50 rounded-2xl border border-blue-100 flex items-center justify-between">
              <div>
                <p className="text-sm font-bold text-blue-900">Email Verified</p>
                <p className="text-xs text-blue-600">Your account is protected</p>
              </div>
              <CheckCircle size={20} className="text-green-500" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const MyESIMs = () => {
  const { lang, orders, user } = useContext(AppContext);
  const t = TRANSLATIONS[lang];

  const myOrders = orders.filter(o => o.userEmail === user?.email);

  return (
    <div className="pt-32 pb-20 max-w-7xl mx-auto px-4">
      <div className="flex items-center justify-between mb-10">
        <h2 className="text-3xl font-black text-blue-900">{t.myESIMs}</h2>
        <div className="flex items-center gap-2 text-sm text-gray-500">
          <User size={16} />
          {user?.email}
        </div>
      </div>

      {myOrders.length === 0 ? (
        <div className="bg-white p-12 rounded-3xl border border-gray-100 text-center">
          <p className="text-gray-500">You haven't purchased any eSIMs yet.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {myOrders.map(order => (
            <div key={order.id} className="bg-white rounded-3xl border border-gray-100 shadow-xl overflow-hidden flex flex-col md:flex-row">
              <div className="p-8 flex-1">
                <div className="flex items-center justify-between mb-6">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold ${order.status === 'Completed' ? 'bg-green-100 text-green-600' : 'bg-orange-100 text-orange-600'}`}>
                    {order.status === 'Completed' ? t.orderCompleted : t.orderPending}
                  </span>
                  <span className="text-xs text-gray-400">#{order.id}</span>
                </div>
                <h3 className="text-2xl font-bold text-blue-900 mb-2">{order.planName}</h3>
                <p className="text-sm text-gray-500 mb-6">{order.data} • {order.validity} • {new Date(order.timestamp).toLocaleDateString()}</p>
                
                <div className="space-y-3">
                  <div className="flex items-center gap-3 text-sm text-gray-600">
                    <CheckCircle size={16} className="text-blue-500" />
                    High-speed 5G/4G Data
                  </div>
                  <div className="flex items-center gap-3 text-sm text-gray-600">
                    <ShieldCheck size={16} className="text-blue-500" />
                    Secure Activation
                  </div>
                </div>
              </div>

              <div className="bg-gray-50 p-8 flex flex-col items-center justify-center border-l border-gray-100 min-w-[240px]">
                {order.status === 'Completed' && order.qrImage ? (
                  <div className="text-center">
                    <div className="bg-white p-4 rounded-2xl shadow-sm mb-4">
                      <img src={order.qrImage} alt="QR Code" className="w-32 h-32 object-contain" />
                    </div>
                    <p className="text-xs font-bold text-blue-900">Scan to Install</p>
                  </div>
                ) : (
                  <div className="text-center text-gray-400">
                    <QrCode size={64} className="mx-auto mb-4 opacity-20" />
                    <p className="text-xs">QR will appear here after approval</p>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Activation Guide Mini */}
      <div className="mt-20 bg-blue-50 p-10 rounded-3xl border border-blue-100">
        <h3 className="text-xl font-bold text-blue-900 mb-8">{t.howToActivate}</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { step: "1", title: t.step1, desc: t.step1Desc },
            { step: "2", title: t.step2, desc: t.step2Desc },
            { step: "3", title: t.step3, desc: t.step3Desc },
            { step: "4", title: t.step4, desc: t.step4Desc },
          ].map((s, i) => (
            <div key={i} className="flex gap-4">
              <span className="flex-shrink-0 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-sm">{s.step}</span>
              <div>
                <h4 className="font-bold text-blue-900 text-sm mb-1">{s.title}</h4>
                <p className="text-xs text-gray-500 leading-relaxed">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const AdminDashboard = () => {
  const { lang, orders, setOrders } = useContext(AppContext);
  const t = TRANSLATIONS[lang];
  const [selectedFiles, setSelectedFiles] = useState<Record<string, File>>({});

  const handleFileChange = (orderId: string, file: File) => {
    setSelectedFiles(prev => ({ ...prev, [orderId]: file }));
  };

  const handleApprove = (orderId: string) => {
    const file = selectedFiles[orderId];
    if (!file) {
      alert('Please select a QR image first');
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      const base64String = reader.result as string;
      const updatedOrders = orders.map(o => 
        o.id === orderId ? { ...o, status: 'Completed' as const, qrImage: base64String } : o
      );
      setOrders(updatedOrders);
      alert('Order approved and QR uploaded!');
    };
    reader.readAsDataURL(file);
  };

  const handleCancel = (orderId: string) => {
    if (window.confirm('Are you sure you want to cancel this order?')) {
      const updatedOrders = orders.map(o => 
        o.id === orderId ? { ...o, status: 'Cancelled' as const } : o
      );
      setOrders(updatedOrders);
    }
  };

  const totalRevenue = orders
    .filter(o => o.status === 'Completed')
    .reduce((sum, o) => sum + o.priceMMK, 0);

  const totalCustomers = new Set(orders.map(o => o.userEmail)).size;
  const pendingCount = orders.filter(o => o.status === 'Pending').length;

  return (
    <div className="pt-32 pb-20 max-w-7xl mx-auto px-4">
      <div className="mb-10">
        <h2 className="text-3xl font-black text-blue-900 mb-8">{t.admin} Dashboard</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
            <div className="text-gray-400 text-xs font-bold uppercase tracking-wider mb-2">Total Revenue</div>
            <div className="text-3xl font-black text-blue-900">{totalRevenue.toLocaleString()} MMK</div>
            <div className="text-xs text-green-500 font-bold mt-1">From completed orders</div>
          </div>
          <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
            <div className="text-gray-400 text-xs font-bold uppercase tracking-wider mb-2">Total Customers</div>
            <div className="text-3xl font-black text-blue-900">{totalCustomers}</div>
            <div className="text-xs text-blue-500 font-bold mt-1">Unique users</div>
          </div>
          <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
            <div className="text-gray-400 text-xs font-bold uppercase tracking-wider mb-2">Pending Orders</div>
            <div className="text-3xl font-black text-orange-500">{pendingCount}</div>
            <div className="text-xs text-orange-400 font-bold mt-1">Awaiting approval</div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-gray-100 shadow-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100">
                <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Order Info</th>
                <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider">User</th>
                <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Payment</th>
                <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Amount</th>
                <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Status</th>
                <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {orders.sort((a, b) => b.timestamp.localeCompare(a.timestamp)).map(order => (
                <tr key={order.id} className="hover:bg-gray-50/50 transition-colors">
                  <td className="px-6 py-6">
                    <div className="font-bold text-blue-900">{order.planName}</div>
                    <div className="text-xs text-gray-400">ID: {order.id} • {new Date(order.timestamp).toLocaleString()}</div>
                  </td>
                  <td className="px-6 py-6 text-sm text-gray-600">{order.userEmail}</td>
                  <td className="px-6 py-6">
                    {order.paymentScreenshot ? (
                      <a href={order.paymentScreenshot} target="_blank" rel="noreferrer" className="text-blue-600 hover:underline flex items-center gap-1 text-xs font-bold">
                        <ImageIcon size={14} />
                        View Screenshot
                      </a>
                    ) : (
                      <span className="text-gray-400 text-xs italic">No Screenshot</span>
                    )}
                  </td>
                  <td className="px-6 py-6 font-bold text-blue-900">{order.priceMMK.toLocaleString()} MMK</td>
                  <td className="px-6 py-6">
                    <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase ${
                      order.status === 'Completed' ? 'bg-green-100 text-green-600' : 
                      order.status === 'Cancelled' ? 'bg-red-100 text-red-600' : 
                      'bg-orange-100 text-orange-600'
                    }`}>
                      {order.status}
                    </span>
                  </td>
                  <td className="px-6 py-6">
                    {order.status === 'Pending' ? (
                      <div className="flex flex-col gap-2">
                        <div className="flex items-center gap-3">
                          <div className="relative">
                            <input 
                              type="file" 
                              id={`file-${order.id}`}
                              className="hidden" 
                              accept="image/*"
                              onChange={(e) => e.target.files?.[0] && handleFileChange(order.id, e.target.files[0])}
                            />
                            <label 
                              htmlFor={`file-${order.id}`}
                              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold cursor-pointer transition-all ${selectedFiles[order.id] ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
                            >
                              <Upload size={14} />
                              {selectedFiles[order.id] ? 'Selected' : t.uploadQR}
                            </label>
                          </div>
                          <button 
                            onClick={() => handleApprove(order.id)}
                            className="px-4 py-2 bg-green-500 hover:bg-green-600 text-white text-xs font-bold rounded-xl transition-all"
                          >
                            {t.approve}
                          </button>
                        </div>
                        <button 
                          onClick={() => handleCancel(order.id)}
                          className="w-fit text-red-500 hover:text-red-700 text-[10px] font-bold uppercase underline"
                        >
                          Cancel Order
                        </button>
                      </div>
                    ) : (
                      <div className={`flex items-center gap-2 font-bold text-xs ${order.status === 'Completed' ? 'text-green-500' : 'text-red-500'}`}>
                        {order.status === 'Completed' ? <CheckCircle size={14} /> : <X size={14} />}
                        {order.status}
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

const Login = () => {
  const { setUser } = useContext(AppContext);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.toLowerCase() === ADMIN_EMAIL.toLowerCase()) {
      if (password === ADMIN_PASSWORD) {
        setUser({ email, role: 'admin' });
        navigate('/admin');
      } else {
        alert('Incorrect password for Admin account.');
      }
    } else {
      // Any other email is treated as a regular user
      setUser({ email, role: 'user' });
      navigate('/');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="max-w-md w-full bg-white p-10 rounded-3xl shadow-xl border border-gray-100">
        <div className="text-center mb-10">
          <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center text-white mx-auto mb-4">
            <Globe size={32} />
          </div>
          <h2 className="text-3xl font-black text-blue-900">Welcome Back</h2>
          <p className="text-gray-500 mt-2">Login to manage your Global eSIMs</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="block text-sm font-bold text-blue-900 mb-2">Email Address</label>
            <input 
              type="email" 
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
              placeholder="name@example.com"
            />
          </div>
          <div>
            <label className="block text-sm font-bold text-blue-900 mb-2">Password</label>
            <input 
              type="password" 
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
              placeholder="••••••••"
            />
          </div>
          <button 
            type="submit"
            className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-2xl transition-all shadow-lg shadow-blue-500/20"
          >
            Login
          </button>
        </form>

        {/* Admin credentials removed for security */}
      </div>
    </div>
  );
};

// --- Main App ---

export default function App() {
  const [lang, setLang] = useState<Language>('EN');
  const [user, setUser] = useState<any>(() => {
    const saved = localStorage.getItem('global_esim_user');
    return saved ? JSON.parse(saved) : null;
  });
  const [cart, setCart] = useState<{ plan: eSIMPlan; selectedOption: DataOption }[]>([]);
  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem('global_esim_orders');
    return saved ? JSON.parse(saved) : [];
  });

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem('global_esim_orders', JSON.stringify(orders));
  }, [orders]);

  // Sync across tabs
  useEffect(() => {
    const handleStorage = (e: StorageEvent) => {
      if (e.key === 'global_esim_orders' && e.newValue) {
        setOrders(JSON.parse(e.newValue));
      }
      if (e.key === 'global_esim_user' && e.newValue) {
        setUser(JSON.parse(e.newValue));
      } else if (e.key === 'global_esim_user' && !e.newValue) {
        setUser(null);
      }
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  useEffect(() => {
    if (user) localStorage.setItem('global_esim_user', JSON.stringify(user));
    else localStorage.removeItem('global_esim_user');
  }, [user]);

  const notify = (msg: string, type: 'success' | 'error' | 'info' = 'success') => {
    window.dispatchEvent(new CustomEvent('app-notify', { detail: { msg, type } }));
  };

  const addToCart = (plan: eSIMPlan, selectedOption: DataOption) => {
    setCart([...cart, { plan, selectedOption }]);
    notify(`${plan.name} (${selectedOption.gb}) added to cart!`, 'success');
  };

  const removeFromCart = (idx: number) => {
    setCart(cart.filter((_, i) => i !== idx));
  };

  const clearCart = () => setCart([]);

  return (
    <AppContext.Provider value={{ 
      lang, setLang, user, setUser, orders, setOrders, cart, addToCart, removeFromCart, clearCart, notify
    }}>
      <Router>
        <div className="min-h-screen bg-white font-sans text-gray-900">
          <Navbar />
          <NotificationSystem />
          
          {/* Floating Telegram Support Button */}
          <a 
            href="https://t.me/Update_AP" 
            target="_blank" 
            rel="noopener noreferrer"
            className="fixed bottom-8 right-8 z-50 w-14 h-14 bg-[#0088cc] text-white rounded-2xl flex items-center justify-center shadow-2xl shadow-blue-500/40 hover:scale-110 transition-transform group"
          >
            <MessageCircle size={28} />
            <span className="absolute right-full mr-4 px-4 py-2 bg-white text-blue-900 text-sm font-bold rounded-xl shadow-xl opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none border border-gray-100">
              Contact Support
            </span>
          </a>

          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/my-esims" element={user ? <MyESIMs /> : <Login />} />
            <Route path="/profile" element={user ? <Profile /> : <Login />} />
            <Route path="/admin" element={user?.role === 'admin' ? <AdminDashboard /> : <Login />} />
            <Route path="/login" element={<Login />} />
          </Routes>
          
          <footer className="bg-gray-50 border-t border-gray-100 py-12">
            <div className="max-w-7xl mx-auto px-4">
              <div className="flex flex-col md:flex-row justify-between items-center gap-8">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white">
                    <Globe size={18} />
                  </div>
                  <span className="text-lg font-bold text-blue-900">Global <span className="text-orange-500">eSIM</span></span>
                </div>
                <div className="flex gap-8 text-sm text-gray-500 font-medium">
                  <Link to="/" className="hover:text-blue-600">Home</Link>
                  <Link to="/my-esims" className="hover:text-blue-600">My eSIMs</Link>
                  <a href="https://t.me/Update_AP" target="_blank" rel="noopener noreferrer" className="hover:text-blue-600">Support</a>
                  <Link to="/login" className="hover:text-blue-600">Admin</Link>
                </div>
                <p className="text-xs text-gray-400">© 2026 Global eSIM. All rights reserved.</p>
              </div>
            </div>
          </footer>
        </div>
      </Router>
    </AppContext.Provider>
  );
}

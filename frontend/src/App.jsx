import React, { useState, useEffect } from 'react';
import Manifest from '@mnfst/sdk';
import LandingPage from './screens/LandingPage';
import DashboardPage from './screens/DashboardPage';
import { testBackendConnection } from './services/apiService';
import config from './constants';
import './index.css';

function App() {
  const [user, setUser] = useState(null);
  const [restaurants, setRestaurants] = useState([]);
  const [currentScreen, setCurrentScreen] = useState(null); // Start as null to show loading
  const [backendConnected, setBackendConnected] = useState(false);
  const manifest = new Manifest({ appId: config.APP_ID, baseURL: config.BACKEND_URL });

  useEffect(() => {
    const initializeApp = async () => {
      console.log('🚀 [APP] Initializing application...');
      const connectionResult = await testBackendConnection();
      setBackendConnected(connectionResult.success);

      if (connectionResult.success) {
        console.log('✅ [APP] Backend connection successful.');
        try {
          const currentUser = await manifest.from('User').me();
          setUser(currentUser);
          setCurrentScreen('dashboard');
          console.log('✅ [APP] User is logged in:', currentUser.email);
        } catch (error) {
          setUser(null);
          setCurrentScreen('landing');
          console.log('ℹ️ [APP] No active user session found.');
        }
      } else {
        console.error('❌ [APP] Backend connection failed:', connectionResult.error);
        setCurrentScreen('landing'); // Show landing page even if backend fails
      }
    };

    initializeApp();
  }, []);

  const handleLogin = async (email, password) => {
    try {
      await manifest.login(email, password);
      const currentUser = await manifest.from('User').me();
      setUser(currentUser);
      setCurrentScreen('dashboard');
    } catch (err) {
      console.error('Login failed:', err);
      alert('Login failed. Please check your credentials.');
    }
  };

  const handleLogout = async () => {
    await manifest.logout();
    setUser(null);
    setCurrentScreen('landing');
  };

  const loadRestaurants = async () => {
    try {
      const response = await manifest.from('Restaurant').find({
        include: ['owner'],
        sort: { createdAt: 'desc' },
      });
      setRestaurants(response.data);
    } catch (err) {
      console.error('Failed to load restaurants:', err);
    }
  };

  const createRestaurant = async (restaurantData, photoFile) => {
    try {
      // 1. Upload the photo file first if it exists
      if (photoFile) {
        const uploadedFile = await manifest.file(photoFile).upload();
        restaurantData.photo = uploadedFile.id; // Assign file ID to the data payload
      }

      // 2. Create the restaurant entity with the photo ID
      const newRestaurant = await manifest.from('Restaurant').create(restaurantData);
      
      // 3. Refresh the list to show the new restaurant
      await loadRestaurants();
      return newRestaurant;
    } catch (err) {
      console.error('Failed to create restaurant:', err);
      alert('Could not create restaurant. Please try again.');
    }
  };

  const renderContent = () => {
    if (currentScreen === null) {
      return <div className="min-h-screen flex items-center justify-center bg-gray-50">Loading...</div>;
    }

    if (currentScreen === 'dashboard' && user) {
      return (
        <DashboardPage
          user={user}
          restaurants={restaurants}
          onLogout={handleLogout}
          onLoadRestaurants={loadRestaurants}
          onCreateRestaurant={createRestaurant}
        />
      );
    }

    return <LandingPage onLogin={handleLogin} />;
  };

  return (
    <div>
      <div className="fixed top-4 right-4 z-50 flex items-center space-x-2">
        <div className={`w-3 h-3 rounded-full ${backendConnected ? 'bg-green-500' : 'bg-red-500'}`}></div>
        <span className={`text-sm font-medium ${backendConnected ? 'text-gray-700' : 'text-red-600'}`}>
          {backendConnected ? 'API Connected' : 'API Disconnected'}
        </span>
      </div>
      {renderContent()}
    </div>
  );
}

export default App;
import React, { useState } from 'react';
import config from '../constants';
import { BuildingStorefrontIcon, ArrowRightIcon } from '@heroicons/react/24/outline';

const LandingPage = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    onLogin(email, password);
  };

  return (
    <div className="min-h-screen bg-white text-gray-800">
      <header className="absolute top-0 left-0 right-0 p-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
           <div className="flex items-center space-x-2">
              <BuildingStorefrontIcon className="h-8 w-8 text-blue-600" />
              <span className="text-2xl font-bold text-gray-900">FoodieFinds</span>
            </div>
            <a 
              href={`${config.BACKEND_URL}/admin`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 text-sm font-semibold text-gray-600 bg-gray-100 rounded-md hover:bg-gray-200 transition-colors"
            >
              Admin Panel
            </a>
        </div>
      </header>

      <main className="min-h-screen flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-16 items-center">
          <div className="text-center md:text-left">
            <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight">
              Discover & <span className="text-blue-600">Enjoy</span><br />Your Favorite Food
            </h1>
            <p className="mt-4 max-w-2xl text-lg text-gray-600 md:mx-0 mx-auto">
              FoodieFinds connects you with the best local restaurants. Browse menus, find new favorites, and manage your own restaurant with ease.
            </p>
            <div className="mt-8 flex gap-4 justify-center md:justify-start">
              <button 
                onClick={() => onLogin('customer@demo.com', 'password')}
                className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 shadow-sm transition-transform hover:scale-105"
              >
                Login as Customer
                <ArrowRightIcon className="ml-2 h-5 w-5" />
              </button>
               <button 
                onClick={() => onLogin('owner@demo.com', 'password')}
                className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-blue-700 bg-blue-100 hover:bg-blue-200 transition-transform hover:scale-105"
              >
                Login as Owner
              </button>
            </div>
          </div>
          <div className="bg-gray-50 p-8 rounded-2xl shadow-lg border border-gray-200">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">Member Login</h2>
            <form onSubmit={handleLoginSubmit} className="space-y-4">
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email Address</label>
                <input 
                  id="email"
                  type="email" 
                  value={email} 
                  onChange={(e) => setEmail(e.target.value)} 
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                  placeholder="you@example.com"
                  required 
                />
              </div>
              <div>
                <label htmlFor="password" className="block text-sm font-medium text-gray-700">Password</label>
                <input 
                  id="password"
                  type="password" 
                  value={password} 
                  onChange={(e) => setPassword(e.target.value)} 
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                  placeholder="••••••••"
                  required 
                />
              </div>
              <button 
                type="submit"
                className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
              >
                Login
              </button>
            </form>
          </div>
        </div>
      </main>
    </div>
  );
};

export default LandingPage;
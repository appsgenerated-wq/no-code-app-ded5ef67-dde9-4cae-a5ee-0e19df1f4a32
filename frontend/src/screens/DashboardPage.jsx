import React, { useEffect, useState } from 'react';
import config from '../constants';
import { ArrowRightOnRectangleIcon, UserCircleIcon, PlusCircleIcon } from '@heroicons/react/24/outline';

const DashboardPage = ({ user, restaurants, onLogout, onLoadRestaurants, onCreateRestaurant }) => {
  const [showForm, setShowForm] = useState(false);
  const [newRestaurant, setNewRestaurant] = useState({ name: '', description: '', address: '' });
  const [photoFile, setPhotoFile] = useState(null);

  useEffect(() => {
    onLoadRestaurants();
  }, []);

  const handleFileChange = (e) => {
    if (e.target.files.length > 0) {
      setPhotoFile(e.target.files[0]);
    }
  };

  const handleCreateRestaurant = async (e) => {
    e.preventDefault();
    await onCreateRestaurant(newRestaurant, photoFile);
    setNewRestaurant({ name: '', description: '', address: '' });
    setPhotoFile(null);
    setShowForm(false);
  };

  const getImageUrl = (photo) => {
    if (!photo || !photo.url) return 'https://via.placeholder.com/400x225.png?text=No+Image';
    return `${config.BACKEND_URL}${photo.url.thumbnail}`;
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <UserCircleIcon className="h-8 w-8 text-gray-500" />
            <div>
              <h1 className="text-xl font-semibold text-gray-900">Welcome, {user.name}!</h1>
              <p className="text-sm text-gray-500 capitalize">{user.role} Dashboard</p>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <a 
              href={`${config.BACKEND_URL}/admin`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200 transition-colors"
            >
              Admin Panel
            </a>
            <button 
              onClick={onLogout}
              className="flex items-center space-x-2 px-4 py-2 text-sm font-medium text-white bg-red-600 rounded-md hover:bg-red-700 transition-colors"
            >
              <ArrowRightOnRectangleIcon className="h-5 w-5" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-800">Restaurants</h2>
          {user.role === 'owner' && (
            <button 
              onClick={() => setShowForm(!showForm)}
              className="flex items-center space-x-2 px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700 transition-colors shadow-sm"
            >
              <PlusCircleIcon className="h-5 w-5" />
              <span>{showForm ? 'Cancel' : 'Add Restaurant'}</span>
            </button>
          )}
        </div>

        {showForm && user.role === 'owner' && (
          <div className="bg-white p-6 rounded-lg shadow-md mb-8 border border-gray-200">
            <h3 className="text-xl font-semibold mb-4 text-gray-900">Create New Restaurant</h3>
            <form onSubmit={handleCreateRestaurant} className="space-y-4">
              <input
                type="text"
                placeholder="Restaurant Name"
                value={newRestaurant.name}
                onChange={(e) => setNewRestaurant({...newRestaurant, name: e.target.value})}
                className="w-full p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                required
              />
              <textarea
                placeholder="Description"
                value={newRestaurant.description}
                onChange={(e) => setNewRestaurant({...newRestaurant, description: e.target.value})}
                className="w-full p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                rows="3"
              />
              <input
                type="text"
                placeholder="Address"
                value={newRestaurant.address}
                onChange={(e) => setNewRestaurant({...newRestaurant, address: e.target.value})}
                className="w-full p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
              />
              <div>
                <label className="block text-sm font-medium text-gray-700">Restaurant Photo</label>
                <input
                  type="file"
                  onChange={handleFileChange}
                  className="mt-1 block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                />
              </div>
              <button type="submit" className="px-5 py-2 bg-blue-600 text-white font-semibold rounded-md hover:bg-blue-700 shadow-sm">
                Create Restaurant
              </button>
            </form>
          </div>
        )}

        {restaurants.length === 0 ? (
          <div className="text-center bg-white p-12 rounded-lg shadow-sm border border-gray-200">
            <p className="text-gray-500">No restaurants found. {user.role === 'owner' ? 'Add your first restaurant to get started!' : ''}</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {restaurants.map(restaurant => (
              <div key={restaurant.id} className="bg-white rounded-lg shadow-md overflow-hidden border border-gray-200 hover:shadow-xl transition-shadow duration-300">
                <img src={getImageUrl(restaurant.photo)} alt={restaurant.name} className="w-full h-48 object-cover"/>
                <div className="p-4">
                  <h3 className="font-bold text-lg text-gray-900">{restaurant.name}</h3>
                  <p className="text-gray-600 text-sm mt-1 truncate">{restaurant.description}</p>
                  <p className="text-gray-500 text-xs mt-2">Owner: {restaurant.owner?.name || 'N/A'}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default DashboardPage;
# FoodieFinds - A Manifest-Powered Food App

Welcome to FoodieFinds, a web application for browsing restaurants and their menus. This project is a complete, full-stack application built using React for the frontend and Manifest as the sole backend solution.

It demonstrates key features of the Manifest platform, including authentication, role-based access control, relational data models, and file uploads.

## Features

- **User Authentication**: Sign up and log in for customers, restaurant owners, and admins.
- **Role-Based Views**: The UI adapts based on the logged-in user's role (e.g., 'owner' role can add new restaurants).
- **Restaurant Listings**: Publicly browse a list of all restaurants.
- **Restaurant Management**: Authenticated owners can create new restaurants, including uploading a photo.
- **Manifest-Powered Backend**: All backend logic, from database to APIs to authentication, is handled automatically by Manifest.
- **SDK Integration**: The React frontend communicates exclusively through the `@mnfst/sdk`.
- **Admin Panel**: A complete, auto-generated admin dashboard is available for managing all data.

## Tech Stack

- **Backend**: Manifest (YAML-based configuration)
- **Frontend**: React, Vite
- **Styling**: Tailwind CSS
- **Icons**: Heroicons
- **API Communication**: Manifest SDK (`@mnfst/sdk`)

## Getting Started

Follow these instructions to get the project up and running on your local machine.

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation & Setup

1.  **Unzip the Project**:
    Extract the contents of the downloaded ZIP file.

2.  **Navigate to the project directory**:
    ```bash
    cd foodie-finds
    ```

3.  **Install dependencies**:
    ```bash
    npm install
    ```

4.  **Run the development server**:
    ```bash
    npm run dev
    ```

5.  **Access the application**:
    Open your web browser and go to `http://localhost:5173` (or the URL provided by Vite).

## Using the App

- **Browse Restaurants**: The main dashboard shows a list of all available restaurants.
- **Login**: Use the login form on the landing page. You can use one of the demo accounts:
    - **Customer**: `customer@demo.com` / `password`
    - **Owner**: `owner@demo.com` / `password`
- **Add a Restaurant**: Log in as an owner to see the 'Add Restaurant' button and form.

### Admin Panel

A powerful, auto-generated admin panel is available to manage all your data, including users, restaurants, menu items, and orders.

- **URL**: [Your Deployed Backend URL]/admin
- **Admin Login**: `admin@manifest.build`
- **Admin Password**: `admin`

From the admin panel, you can manually create the demo users (`customer@demo.com`, `owner@demo.com`) to test the application's role-based features.
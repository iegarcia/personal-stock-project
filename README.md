# Home Inventory System

![cute-cat-moving-boxex](frontend/src/assets/moving-cute-boxes-cat-tired.gif)

A home inventory system designed to manage products through barcode scanning. It keeps detailed stock control across different household locations, such as pantry, cupboard and under-the-counter cabinet.

> **Origin**: this project came from the need for a local home inventory — a personal-use system that runs entirely offline and does not require an internet connection.

## Screenshots

![Dashboard](docs/home-dashboard.png)
_Inventory dashboard: stock summary per location and recent entries_

![Add product](docs/add-product.png)
_Product entry form with barcode scanner integration_

## Main Features

### Product Management

- Product registration via barcode scanner
- Stock control across multiple locations
- Product categorization
- Quantity tracking
- Consumption logging
- Movement history

### Supported Locations

- Pantry
- Under-the-counter cabinet
- Cupboard

### Product Categories

- Infusions
- Canned food
- Flour and baking mixes
- Condiments
- Soups and broths
- Preserved goods
- Grains and cereals
- Biscuits
- Bakery products
- Sweets
- Oils
- Vinegars
- Salts
- Spices
- Spices (restock)

## Functionalities

### Dashboard

- General overview of the inventory
- Quantity summary per location
- List of recent movements
- Quick access to main functions

### Stock Management

- Add new products
- Update existing quantities
- Log consumption
- Search by name or category
- View full product details

## Project Structure

```
proyecto-inventario/
├── frontend/           # React + Vite application
│   ├── src/
│   │   ├── components/ # React components
│   │   ├── views/      # Main views
│   │   ├── services/   # API services
│   │   └── assets/     # Resources and utilities
│   └── ...
│
└── backend/            # Node.js + Express server
    ├── routes/        # API routes
    ├── models/        # Data models
    ├── service/       # Business logic
    ├── dao/           # Data access layer
    └── db/            # Database configuration
```

## Technologies

### Frontend

- React
- Vite
- React Bootstrap
- React Router DOM
- Axios
- SweetAlert2

### Backend

- Node.js
- Express
- Sequelize (ORM)
- MySQL (local, served via WAMP)
- CORS

## Installation and Setup

1. Clone the repository
2. Set up the local MySQL database (WAMP)

### Backend

```bash
cd backend
npm install
# Configure the .env file with your local database credentials
npm start
```

### Frontend

```bash
cd frontend
npm install
npm start
```

## Usage

1. Start the backend (port 3000)
2. Start the frontend (Vite)
3. Open the application in a browser
4. Use a barcode scanner to:
   - Register new products
   - Look up existing products
   - Update quantities
   - Log consumption

## Data Model

### Product

- Name
- Quantity
- Product type
- Category
- Barcode
- Location
- Creation date
- Last modification date

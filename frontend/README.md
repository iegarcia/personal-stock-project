# Inventory System — Frontend

Frontend of a home inventory system built with React and Vite. The system manages products through a barcode scanner for efficient stock control.

## Main Features

- Intuitive inventory management interface
- Barcode scanner integration
- Multiple location support
- Product categorization
- Search by name and category
- Stock control per location

## Views

### Home (/)

- Main dashboard with product summary per location
- Integrated barcode scanner
- Recent entries list
- Quick access to main functions

### Add Product (/add)

- Product entry form
- Barcode scanner integration
- Autocomplete for existing products
- Location and category selection

### Product Details

- Detailed product view
- Stock information per location
- Product consumption feature
- Option to add stock in new locations

### Search (/search)

- Search by product name
- Category filtering
- Results table view

## Key Functionalities

### Barcode Scanner

The system is designed to work with a physical barcode scanner:

- Automatic detection of existing products
- Information autocomplete
- Real-time validation

### Stock Management

- Quantity control per location
- Product consumption flow
- Movement logging
- Available-stock validation

### User Interface

- Responsive design with Bootstrap
- User feedback messages
- Intuitive navigation
- Form validation

## Technologies

- React
- Vite
- React Bootstrap
- React Router DOM
- SweetAlert2 (notifications)

## Backend Integration

The frontend communicates with the backend through a REST API for:

- Product management
- Stock control
- Search and filtering
- Data validation

## Usage

1. The home screen shows the current state of the inventory
2. Use the barcode scanner to identify products
3. For new products, fill in the required fields
4. For existing products, the system autocompletes the information
5. Use the search function to find specific products
6. Log product consumption from the details view

## Installation and Setup

```bash
# Install dependencies
npm install

# Run in development mode
npm start

# Build for production
npm run build
```

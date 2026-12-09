# Inventory System — Backend

Backend of the home inventory system built with Node.js, Express and Sequelize. It provides a REST API to manage the product inventory.

## Project Structure

```
backend/
├── assets/
│   └── constants.js       # System constants (categories, locations)
├── dao/
│   ├── daoFactory.js     # Factory to create DAO instances
│   ├── daoProducts.js    # DAO interface
│   └── daoProductsDb.js  # DAO implementation for the database
├── db/
│   └── database.js       # Database configuration
├── models/
│   └── Product.js        # Sequelize product model
├── routes/
│   ├── homeRoutes.js     # Dashboard routes
│   └── productRoutes.js  # Product management routes
├── service/
│   ├── homeService.js    # Dashboard services
│   └── productService.js # Product services
└── index.js              # Application entry point
```

## API Endpoints

### Products

#### GET /:codigo

- Gets a product by its barcode
- Returns an array of products across locations

#### POST /add

- Adds a new product
- Validates allowed categories and locations
- Required fields:
  - name: string
  - amount: number
  - productType: string
  - category: string (must exist in constants)
  - barcode: string
  - location: string (must exist in constants)

#### POST /modify

- Consumes one unit of a product
- Required fields:
  - barcode: string
  - location: string

#### POST /increase

- Increases the quantity of an existing product
- Required fields:
  - barcode: string
  - amount: number
  - location: string

#### GET /search?name=

- Searches products by name (partial match)

#### GET /searchCategory?category=

- Searches products by category

#### DELETE /delete/:barcode

- Deletes a product by its barcode

### Dashboard

- Provides inventory statistics and summaries
- Total products
- Products per location
- Recent movements

## Database

### Product Model

```javascript
{
  name: string,
  amount: smallint,
  productType: string,
  category: enum(categories),
  barcode: string,
  location: enum(locations),
  createdAt: datetime,
  updatedAt: datetime
}
```

## Features

- Layered architecture (Routes → Service → DAO)
- Input data validation
- Centralized error handling
- Multiple location support
- Categorization system
- Stock control per location

## Validations

- Allowed categories
- Allowed locations
- Product existence
- Available stock for consumption

## Technologies

- Node.js
- Express
- Sequelize (ORM)
- MySQL/MariaDB (local, served via WAMP)

## Installation and Setup

1. Install dependencies:

```bash
npm install
```

2. Configure environment variables (`.env`):

```env
DB_NAME=local_db_name
DB_USER=local_user
DB_PASSWORD=local_password
DB_HOST=localhost
PORT=3000
```

3. Start the server:

```bash
npm start
```

## Development

- The endpoints are designed to support a basic inventory system
- The DAO layer allows swapping the storage implementation
- Constants (categories and locations) can be modified in `assets/constants.js`
- Soft-delete implementation to keep a product history

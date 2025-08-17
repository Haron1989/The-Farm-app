# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

# 🐐 Goat Farm Management App

A comprehensive web application for managing goat farm operations, built with React, TypeScript, and Node.js.

## Features

### 🏠 Dashboard
- Real-time farm statistics and metrics
- Financial overview (income, expenses, profit/loss)
- Quick action buttons for common tasks
- Recent activity feed

### 🐐 Goat Management
- Complete goat inventory with detailed profiles
- Track breeding lineage and genealogy
- Status management (active, sold, deceased, quarantined)
- Individual goat health and production history

### 🏥 Health Records
- Vaccination tracking and scheduling
- Medical treatment records
- Veterinary visit logs
- Health alert notifications

### 👶 Breeding Management
- Mating records and breeding schedules
- Pregnancy tracking and due dates
- Birth records and kid management
- Breeding performance analytics

### 🌾 Feed Management
- Feed inventory and cost tracking
- Supplier management
- Consumption monitoring
- Feed cost analysis

### 💰 Financial Tracking
- Income and expense categorization
- Profit/loss analysis
- Transaction history
- Financial reporting

### 📊 Production Records
- Milk production tracking
- Quality grade monitoring
- Production analytics and trends
- Export capabilities

## Technology Stack

### Frontend
- **React** with TypeScript for type safety
- **Vite** for fast development and building
- **React Router** for navigation
- **Tailwind CSS** for styling
- **Lucide React** for icons
- **Axios** for API communication
- **Recharts** for data visualization

### Backend
- **Node.js** with Express.js
- **TypeScript** for type safety
- **SQLite** for local database storage
- **Express Validator** for input validation
- **CORS** enabled for cross-origin requests

## Getting Started

### Prerequisites
- Node.js 16+ installed
- npm or yarn package manager

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd "The Farm App"
   ```

2. Install frontend dependencies:
   ```bash
   npm install
   ```

3. Install backend dependencies:
   ```bash
   cd server
   npm install
   cd ..
   ```

### Development

1. Start the backend server:
   ```bash
   cd server
   npm run dev
   ```
   The API server will run on `http://localhost:3001`

2. Start the frontend development server:
   ```bash
   npm run dev
   ```
   The React app will run on `http://localhost:5173`

### Building for Production

1. Build the backend:
   ```bash
   cd server
   npm run build
   ```

2. Build the frontend:
   ```bash
   npm run build
   ```

## API Endpoints

### Goats
- `GET /api/goats` - Get all goats
- `POST /api/goats` - Create new goat
- `GET /api/goats/:id` - Get goat by ID
- `PUT /api/goats/:id` - Update goat
- `DELETE /api/goats/:id` - Delete goat

### Health Records
- `GET /api/health` - Get all health records
- `POST /api/health` - Create health record
- `GET /api/health/goat/:goat_id` - Get health records for specific goat

### Breeding Records
- `GET /api/breeding` - Get all breeding records
- `POST /api/breeding` - Create breeding record
- `PUT /api/breeding/:id/birth` - Update birth details

### Financial Records
- `GET /api/financial` - Get all financial records
- `POST /api/financial` - Create financial record
- `GET /api/financial/summary` - Get financial summary

### Production Records
- `GET /api/production` - Get all production records
- `POST /api/production` - Create production record
- `GET /api/production/milk/summary` - Get milk production summary

### Dashboard
- `GET /api/dashboard/stats` - Get dashboard statistics
- `GET /api/dashboard/recent-activities` - Get recent activities

## Database Schema

The application uses SQLite with the following main tables:
- `goats` - Basic goat information and status
- `health_records` - Medical and health tracking
- `breeding_records` - Mating and reproduction data
- `feed_records` - Feed purchases and inventory
- `financial_records` - Income and expense tracking
- `production_records` - Milk and other production data

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support and questions, please create an issue in the repository or contact the development team.

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default tseslint.config([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

# 🏢 Companies Directory# Companies Directory

A stunning, feature-rich companies directory application with modern glassmorphism UI, built with React, TypeScript, and MongoDB.A modern, responsive web application for browsing and managing company information. Built with React, TypeScript, and Supabase.

![Companies Directory](https://img.shields.io/badge/React-18-blue) ![TypeScript](https://img.shields.io/badge/TypeScript-5-blue) ![MongoDB](https://img.shields.io/badge/MongoDB-7-green) ![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-cyan)![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=flat-square&logo=typescript&logoColor=white)

![React](https://img.shields.io/badge/React-20232A?style=flat-square&logo=react&logoColor=61DAFB)

## ✨ Features![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white)

![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=flat-square&logo=tailwind-css&logoColor=white)

### 🎨 **Modern Glassmorphism Design**

- Dark gradient background with purple/blue theme## Features

- Frosted glass components with backdrop blur

- Smooth animations and hover effects- 🔍 **Advanced Search & Filtering** - Search companies by name or description

- Gradient text and glowing elements- 🏢 **Industry Filter** - Filter companies by industry sector

- Responsive and mobile-friendly- 📍 **Location Search** - Find companies by location

- 🔄 **Sorting Options** - Sort by name, employee count, or founding year

### 📊 **Dual View Modes**- 📱 **Responsive Design** - Optimized for all screen sizes

- **Card View**: Beautiful grid layout with detailed company cards- ⚡ **Fast Performance** - Built with Vite for lightning-fast HMR

- **Table View**: Sortable table with comprehensive data display- 🎨 **Modern UI** - Clean interface with Tailwind CSS

- Seamless toggle between views- 📄 **Pagination** - Efficient data loading with pagination

### 🔍 **Advanced Filtering & Search**## Tech Stack

- Real-time search with 300ms debouncing

- Filter by industry### Frontend

- Filter by location- **Framework**: React 18

- Clear all filters with one click- **Language**: TypeScript

- Active filter counter- **Build Tool**: Vite

- **Styling**: Tailwind CSS

### 📈 **Live Statistics Dashboard**- **HTTP Client**: Axios

- Total companies count- **Icons**: Lucide React

- Active filters indicator- **Linting**: ESLint

- Currently displayed items

- Items per page### Backend

- **Runtime**: Node.js

### 🎯 **Smart Sorting**- **Framework**: Express.js

- Sort by company name- **Database**: MongoDB

- Sort by founded year- **ODM**: Native MongoDB Driver

- Sort by employee count

- Toggle ascending/descending order## Prerequisites

- Visual sort indicators

Before you begin, ensure you have installed:

### ⚡ **Performance Optimized**- Node.js (v18 or higher)

- Loading skeletons for better UX- npm or yarn package manager

- Debounced search to reduce API calls- MongoDB (local installation or MongoDB Atlas account)

- Pagination support

- Efficient MongoDB queries## Installation

## 🚀 Quick Start### 1. Clone the repository:

````bash

### Prerequisitesgit clone <repository-url>

- Node.js (v16 or higher)cd companies-directory-frontend

- MongoDB (running on localhost:27017)```



### Installation### 2. Install Frontend Dependencies:

```bash

1. **Clone the repository**npm install

```bash```

cd companies_directory_frontend-main

```### 3. Install Backend Dependencies:

```bash

2. **Install dependencies**cd backend

```bashnpm install

npm install```

````

### 4. Set up MongoDB:

3. **Set up the backend**

```bash**Option A: Local MongoDB**

cd backend- Install MongoDB locally

npm install- Start MongoDB service: `mongod`

```

**Option B: MongoDB Atlas (Cloud)**

4. **Seed the database**- Create a free account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)

`````bash- Create a cluster and get your connection string

node seed.js

```### 5. Configure Environment Variables:



5. **Start the backend server****Backend (.env in /backend directory):**

```bash```bash

node server.jscd backend

```cp .env.example .env

Backend will run on `http://localhost:5001````



6. **Start the frontend (in a new terminal)**Edit `backend/.env`:

```bash```

cd ..MONGODB_URI=mongodb://localhost:27017

npm run dev# OR for MongoDB Atlas:

```# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/

Frontend will run on `http://localhost:5173`DB_NAME=companies_directory

PORT=5001

7. **Open your browser**```

Navigate to `http://localhost:5173` and enjoy! 🎉

**Frontend (.env in root directory):**

## 🏗️ Project Structure```bash

cd ..

```cp .env.example .env

companies_directory_frontend-main/```

├── src/

│   ├── components/          # React componentsEdit `.env`:

│   │   ├── CompanyCard.tsx      # Card view component```

│   │   ├── CompanyTable.tsx     # Table view componentVITE_API_BASE_URL=http://localhost:5001/api

│   │   ├── FilterBar.tsx        # Search and filters```

│   │   ├── Stats.tsx            # Statistics dashboard

│   │   ├── ViewToggle.tsx       # View mode switcher### 6. Seed the Database:

│   │   ├── SortControls.tsx     # Sorting controls```bash

│   │   ├── Pagination.tsx       # Pagination componentcd backend

│   │   ├── LoadingState.tsx     # Loading skeletonsnpm run seed

│   │   ├── EmptyState.tsx       # Empty results state```

│   │   └── ErrorState.tsx       # Error handling

│   ├── lib/## Development

│   │   └── api.ts           # Axios API client

│   ├── types/### Start the Backend Server:

│   │   └── company.ts       # TypeScript types```bash

│   ├── App.tsx              # Main applicationcd backend

│   ├── index.css            # Global styles + custom utilitiesnpm run dev

│   └── main.tsx             # Entry point```

├── backend/

│   ├── server.js            # Express API serverThe API will be available at `http://localhost:5001`

│   ├── db.js                # MongoDB connection

│   ├── seed.js              # Database seeding### Start the Frontend Development Server:

│   └── package.json```bash

├── package.json# In a new terminal, from the root directory

└── README.mdnpm run dev

`````

## 🎨 Design SystemThe application will be available at `http://localhost:5173`

### Color Palette> **Note:** Make sure MongoDB is running and the backend server is started before starting the frontend.

- **Primary**: Blue (#3b82f6) to Purple (#a855f7)

- **Background**: Dark gradients (Slate 900 to Purple 900)## Building for Production

- **Glass Effects**: White with low opacity + backdrop blur

- **Text**: White with varying opacitiesCreate a production build:

- **Accents**: Blue, Purple, Pink, Green, Orange```bash

npm run build

### Custom CSS Classes```

- `.glass` - Frosted glass effect

- `.glass-dark` - Dark glass variantPreview the production build:

- `.hover-lift` - Smooth lift on hover```bash

- `.fade-in` - Fade in animationnpm run preview

- `.glow`, `.glow-blue`, `.glow-purple` - Glowing shadows```

- `.animate-gradient` - Animated gradient background

## Scripts

## 📝 API Endpoints

- `npm run dev` - Start development server

### Backend API (Port 5001)- `npm run build` - Build for production

- `npm run preview` - Preview production build

- `GET /api/companies` - Fetch companies with filters- `npm run lint` - Run ESLint
  - Query params: `page`, `search`, `industry`, `location`, `sortField`, `sortOrder`- `npm run lint:fix` - Fix ESLint errors

  - Returns: `{ companies, pagination }`- `npm run typecheck` - Check TypeScript types

- `GET /api/companies/industries` - Get all industries## Project Structure
  - Returns: `{ industries }`

````

- `GET /health` - Health check├── backend/                 # Backend API server

  - Returns: `{ status: 'ok' }`│   ├── server.js           # Express server setup

│   ├── db.js               # MongoDB connection and configuration

## 🛠️ Technologies│   ├── seed.js             # Database seeding script

│   ├── package.json

### Frontend│   └── .env.example

- **React 18** - UI library├── src/                     # Frontend React application

- **TypeScript** - Type safety│   ├── components/         # Reusable React components

- **Vite** - Build tool│   │   ├── CompanyCard.tsx

- **Tailwind CSS** - Utility-first styling│   │   ├── FilterBar.tsx

- **Axios** - HTTP client│   │   ├── Pagination.tsx

- **Lucide React** - Icon library│   │   └── ...

│   ├── services/          # API service layer

### Backend│   │   └── companyService.ts

- **Node.js** - Runtime│   ├── lib/               # Library configurations

- **Express.js** - Web framework│   │   └── api.ts         # Axios client setup

- **MongoDB** - Database│   ├── types/             # TypeScript type definitions

- **CORS** - Cross-origin support│   │   └── company.ts

│   ├── utils/             # Utility functions

## 🎯 Key Features Implementation│   ├── hooks/             # Custom React hooks

│   ├── constants/         # Application constants

### Debounced Search│   └── App.tsx            # Main application component

Search input uses a 300ms debounce to reduce unnecessary API calls:├── package.json            # Frontend dependencies

```typescript└── .env.example            # Environment variables template

useEffect(() => {```

  const timer = setTimeout(() => {

    if (searchInput !== filters.search) {## Database Schema

      onFilterChange({ ...filters, search: searchInput });

    }The application uses MongoDB with the following document structure:

  }, 300);

  return () => clearTimeout(timer);```javascript

}, [searchInput]);{

```  _id: ObjectId,

  name: String,

### Glassmorphism Effect  description: String,

Custom glass classes for beautiful frosted glass effect:  industry: String,

```css  location: String,

.glass {  employee_count: Number,

  background: rgba(255, 255, 255, 0.1);  founded_year: Number,

  backdrop-filter: blur(10px);  website: String (optional),

  border: 1px solid rgba(255, 255, 255, 0.2);  created_at: Date (optional)

}}

````

### Smooth Animations### Indexes:

Custom animation utilities for professional feel:- Text index on `name` and `description` for full-text search

```css- Single field indexes on `industry`, `location`, `founded_year`, and `employee_count` for filtering and sorting

.hover-lift {

transition: transform 0.3s ease;## Contributing

}

.hover-lift:hover {Contributions are welcome! Please read [CONTRIBUTING.md](CONTRIBUTING.md) for details.

transform: translateY(-5px);

}## License

````

This project is licensed under the MIT License.

## 📊 Database Schema

## Contact

```javascript

{For questions or support, please open an issue in the repository.

  _id: ObjectId,
  name: String,
  industry: String,
  location: String,
  description: String,
  employee_count: Number,
  founded_year: Number,
  website: String
}
````

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the MIT License.

## 🎉 Acknowledgments

- Design inspired by modern glassmorphism trends
- Icons by [Lucide](https://lucide.dev)
- Built with passion and attention to detail

---

**Made with ❤️ using React, TypeScript, and MongoDB**

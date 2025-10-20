# Companies Directory - Backend API

Express.js REST API server with MongoDB for the Companies Directory application.

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB
- **Driver**: Native MongoDB Driver

## API Endpoints

### GET /api/health

Health check endpoint

**Response:**

```json
{
  "status": "ok",
  "message": "Server is running"
}
```

### GET /api/companies

Fetch companies with filtering, sorting, and pagination

**Query Parameters:**

- `search` (string) - Search in company name and description
- `industry` (string) - Filter by industry
- `location` (string) - Filter by location (case-insensitive)
- `sortField` (string) - Field to sort by: `name`, `employee_count`, `founded_year`
- `sortOrder` (string) - Sort direction: `asc` or `desc`
- `page` (number) - Page number (default: 1)

**Example:**

```bash
curl "http://localhost:5001/api/companies?search=tech&industry=Technology&sortField=employee_count&sortOrder=desc&page=1"
```

**Response:**

```json
{
  "companies": [...],
  "totalCount": 42,
  "totalPages": 4,
  "currentPage": 1
}
```

### GET /api/companies/industries

Get unique list of all industries

**Response:**

```json
{
  "industries": ["Technology", "Finance", "Healthcare", ...]
}
```

### POST /api/companies

Create a new company

**Request Body:**

```json
{
  "name": "Company Name",
  "industry": "Technology",
  "location": "San Francisco, CA",
  "employee_count": 100,
  "founded_year": 2020,
  "description": "Company description",
  "website": "https://example.com"
}
```

**Response:**

```json
{
  "message": "Company created successfully",
  "id": "507f1f77bcf86cd799439011"
}
```

### GET /api/companies/:id

Get a single company by MongoDB ObjectId

**Response:**

```json
{
  "_id": "507f1f77bcf86cd799439011",
  "name": "Company Name",
  ...
}
```

## Database

### Collection: companies

**Document Structure:**

```javascript
{
  _id: ObjectId,
  name: String,
  description: String,
  industry: String,
  location: String,
  employee_count: Number,
  founded_year: Number,
  website: String,
  created_at: Date
}
```

### Indexes:

- Text index on `name` and `description`
- Single field indexes on `industry`, `location`, `founded_year`, `employee_count`

## Scripts

```bash
# Start server
npm start

# Start with auto-reload (development)
npm run dev

# Seed database with sample data
npm run seed
```

## Environment Variables

Create a `.env` file:

```env
MONGODB_URI=mongodb://localhost:27017
DB_NAME=companies_directory
PORT=5001
```

For MongoDB Atlas:

```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/?retryWrites=true&w=majority
DB_NAME=companies_directory
PORT=5001
```

## Setup

1. Install dependencies:

```bash
npm install
```

2. Ensure MongoDB is running:

```bash
# For local MongoDB
mongod

# Or use MongoDB Atlas
```

3. Create `.env` file with your configuration

4. Seed the database:

```bash
npm run seed
```

5. Start the server:

```bash
npm start
```

## CORS Configuration

The API allows cross-origin requests from any domain. For production, update the CORS configuration in `server.js`:

```javascript
app.use(
  cors({
    origin: "https://your-frontend-domain.com",
  })
);
```

## Error Handling

All endpoints return appropriate HTTP status codes:

- `200` - Success
- `201` - Created
- `404` - Not Found
- `500` - Internal Server Error

Error responses follow this format:

```json
{
  "error": "Error message"
}
```

## Performance Considerations

- Connection pooling is enabled (10 max, 2 min connections)
- Database indexes optimize query performance
- Text search uses MongoDB's full-text search capability
- Pagination limits results to 12 items per page

## Deployment

### Heroku

```bash
# Set environment variables
heroku config:set MONGODB_URI=your_mongodb_atlas_uri
heroku config:set DB_NAME=companies_directory
heroku config:set PORT=5001

# Deploy
git push heroku main
```

### Railway/Render

- Set environment variables in dashboard
- Deploy from GitHub repository

## License

MIT

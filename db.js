import { MongoClient } from "mongodb";
import dotenv from "dotenv";

dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI || "mongodb://localhost:27017";
const DB_NAME = process.env.DB_NAME || "companies_directory";

let client;
let db;

// Minimal in-memory sample data (used as a fallback when MongoDB is unavailable)
const sampleCompanies = [
  {
    name: "Tech Innovations Inc",
    industry: "Technology",
    location: "San Francisco, CA",
    employee_count: 1500,
    founded_year: 2010,
    description:
      "Leading provider of cloud-based solutions and AI technologies for enterprise clients.",
    website: "https://techinnovations.com",
  },
  {
    name: "Green Energy Solutions",
    industry: "Energy",
    location: "Austin, TX",
    employee_count: 800,
    founded_year: 2015,
    description:
      "Renewable energy company focused on solar and wind power solutions for businesses.",
    website: "https://greenenergy.com",
  },
  {
    name: "Global Finance Corp",
    industry: "Finance",
    location: "New York, NY",
    employee_count: 3000,
    founded_year: 1998,
    description:
      "International financial services company providing investment banking and wealth management.",
    website: "https://globalfinance.com",
  },
  {
    name: "HealthCare Plus",
    industry: "Healthcare",
    location: "Boston, MA",
    employee_count: 2200,
    founded_year: 2005,
    description:
      "Healthcare technology company developing innovative medical devices and patient management systems.",
    website: "https://healthcareplus.com",
  },
  {
    name: "EduTech Learning",
    industry: "Education",
    location: "Seattle, WA",
    employee_count: 600,
    founded_year: 2018,
    description:
      "Online education platform offering courses and certifications in technology and business.",
    website: "https://edutechlearning.com",
  },
  {
    name: "AutoDrive Motors",
    industry: "Automotive",
    location: "Detroit, MI",
    employee_count: 5000,
    founded_year: 2012,
    description:
      "Automotive manufacturer specializing in electric and autonomous vehicles.",
    website: "https://autodrivemotors.com",
  },
  {
    name: "Fashion Forward",
    industry: "Retail",
    location: "Los Angeles, CA",
    employee_count: 1200,
    founded_year: 2008,
    description:
      "E-commerce fashion retailer offering trendy clothing and accessories worldwide.",
    website: "https://fashionforward.com",
  },
  {
    name: "FoodDelight Restaurants",
    industry: "Food & Beverage",
    location: "Chicago, IL",
    employee_count: 4500,
    founded_year: 1995,
    description:
      "Chain of upscale restaurants known for farm-to-table dining experiences.",
    website: "https://fooddelight.com",
  },
  {
    name: "CloudNet Services",
    industry: "Technology",
    location: "San Jose, CA",
    employee_count: 900,
    founded_year: 2016,
    description:
      "Cloud infrastructure and managed services provider for startups and enterprises.",
    website: "https://cloudnetservices.com",
  },
  {
    name: "Construction Masters",
    industry: "Construction",
    location: "Houston, TX",
    employee_count: 2000,
    founded_year: 2000,
    description:
      "Commercial construction company specializing in sustainable building practices.",
    website: "https://constructionmasters.com",
  },
  {
    name: "Media Stream Inc",
    industry: "Entertainment",
    location: "Los Angeles, CA",
    employee_count: 1800,
    founded_year: 2013,
    description:
      "Digital media company producing original content for streaming platforms.",
    website: "https://mediastream.com",
  },
  {
    name: "BioTech Research",
    industry: "Biotechnology",
    location: "San Diego, CA",
    employee_count: 750,
    founded_year: 2014,
    description:
      "Biotechnology research company developing breakthrough therapies for rare diseases.",
    website: "https://biotechresearch.com",
  },
];

// Simple in-memory collection wrapper with the minimal API the server expects
function makeMockCollection(dataArray) {
  const data = dataArray.map((d, i) => ({ ...d, _id: `${i + 1}` }));

  function matchFilter(item, filter = {}) {
    // text search (naive) - checks name and description
    if (filter.$text && filter.$text.$search) {
      const s = filter.$text.$search.toLowerCase();
      if (!`${item.name} ${item.description}`.toLowerCase().includes(s))
        return false;
    }

    if (filter.industry && item.industry !== filter.industry) return false;

    if (filter.location && filter.location.$regex) {
      const regex = new RegExp(
        filter.location.$regex,
        filter.location.$options || ""
      );
      if (!regex.test(item.location)) return false;
    }

    return true;
  }

  return {
    find(filter = {}) {
      const matched = data.filter((d) => matchFilter(d, filter));
      return {
        sort(sortObj) {
          const [[field, order]] = Object.entries(sortObj || { name: 1 });
          matched.sort((a, b) => {
            if (a[field] == null) return 1;
            if (b[field] == null) return -1;
            if (a[field] < b[field]) return order === 1 ? -1 : 1;
            if (a[field] > b[field]) return order === 1 ? 1 : -1;
            return 0;
          });
          return this;
        },
        skip(n) {
          this._skip = n;
          return this;
        },
        limit(n) {
          this._limit = n;
          return this;
        },
        async toArray() {
          const start = this._skip || 0;
          const end = this._limit != null ? start + this._limit : undefined;
          return matched.slice(start, end);
        },
      };
    },
    async countDocuments(filter = {}) {
      return data.filter((d) => matchFilter(d, filter)).length;
    },
    async distinct(field) {
      const set = new Set(data.map((d) => d[field]).filter(Boolean));
      return Array.from(set);
    },
    async insertOne(doc) {
      const newDoc = { ...doc, _id: `${data.length + 1}` };
      data.push(newDoc);
      return { insertedId: newDoc._id };
    },
    async findOne(query) {
      if (query._id)
        return data.find((d) => `${d._id}` === `${query._id}`) || null;
      return null;
    },
    async createIndex() {
      // no-op for mock
      return;
    },
  };
}

/**
 * Connects to MongoDB database if available, otherwise falls back to the in-memory mock
 */
export async function connectToDatabase() {
  if (db) return { db, client };

  try {
    client = new MongoClient(MONGODB_URI, { maxPoolSize: 10, minPoolSize: 2 });
    await client.connect();
    console.log("✓ Connected to MongoDB");
    db = client.db(DB_NAME);
    // attempt to create indexes if collection exists
    try {
      const collection = db.collection("companies");
      await collection.createIndex({ name: "text", description: "text" });
      await collection.createIndex({ industry: 1 });
      await collection.createIndex({ location: 1 });
      await collection.createIndex({ founded_year: 1 });
      await collection.createIndex({ employee_count: 1 });
      console.log("✓ Database indexes created");
    } catch (e) {
      // ignore index creation errors
    }
    return { db, client };
  } catch (error) {
    console.warn(
      "MongoDB not available, falling back to in-memory mock. Reason:",
      error && error.message ? error.message : error
    );
    // Provide a minimal mock db object with collection(name) -> mockCollection
    db = {
      collection: () => makeMockCollection(sampleCompanies),
    };
    return { db, client: null };
  }
}

/**
 * Closes the database connection if a real client exists
 */
export async function closeDatabase() {
  if (client) {
    await client.close();
    console.log("✓ Disconnected from MongoDB");
  }
}

/**
 * Gets the database instance
 */
export function getDatabase() {
  if (!db) {
    throw new Error("Database not initialized. Call connectToDatabase first.");
  }
  return db;
}

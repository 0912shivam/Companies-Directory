import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { connectToDatabase, closeDatabase, getDatabase } from "./db.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const ITEMS_PER_PAGE = 12;

// Middleware
app.use(cors());
app.use(express.json());

/**
 * Health check endpoint
 */
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", message: "Server is running" });
});

/**
 * GET /api/companies
 * Fetch companies with filtering, sorting, and pagination
 */
app.get("/api/companies", async (req, res) => {
  try {
    const db = getDatabase();
    const collection = db.collection("companies");

    // Extract query parameters
    const {
      search = "",
      industry = "",
      location = "",
      sortField = "name",
      sortOrder = "asc",
      page = 1,
    } = req.query;

    // Build filter query
    const filter = {};

    if (search) {
      filter.$text = { $search: search };
    }

    if (industry) {
      filter.industry = industry;
    }

    if (location) {
      filter.location = { $regex: location, $options: "i" };
    }

    // Build sort query
    const sort = {};
    sort[sortField] = sortOrder === "asc" ? 1 : -1;

    // Calculate pagination
    const pageNum = parseInt(page);
    const skip = (pageNum - 1) * ITEMS_PER_PAGE;

    // Execute queries
    const [companies, totalCount] = await Promise.all([
      collection
        .find(filter)
        .sort(sort)
        .skip(skip)
        .limit(ITEMS_PER_PAGE)
        .toArray(),
      collection.countDocuments(filter),
    ]);

    const totalPages = Math.ceil(totalCount / ITEMS_PER_PAGE);

    res.json({
      companies,
      totalCount,
      totalPages,
      currentPage: pageNum,
    });
  } catch (error) {
    console.error("Error fetching companies:", error);
    res.status(500).json({ error: "Failed to fetch companies" });
  }
});

/**
 * GET /api/companies/industries
 * Get unique list of industries
 */
app.get("/api/companies/industries", async (req, res) => {
  try {
    const db = getDatabase();
    const collection = db.collection("companies");

    const industries = await collection.distinct("industry");
    const sortedIndustries = industries.sort();

    res.json({ industries: sortedIndustries });
  } catch (error) {
    console.error("Error fetching industries:", error);
    res.status(500).json({ error: "Failed to fetch industries" });
  }
});

/**
 * POST /api/companies
 * Create a new company (optional - for future use)
 */
app.post("/api/companies", async (req, res) => {
  try {
    const db = getDatabase();
    const collection = db.collection("companies");

    const company = {
      ...req.body,
      created_at: new Date(),
    };

    const result = await collection.insertOne(company);

    res.status(201).json({
      message: "Company created successfully",
      id: result.insertedId,
    });
  } catch (error) {
    console.error("Error creating company:", error);
    res.status(500).json({ error: "Failed to create company" });
  }
});

/**
 * GET /api/companies/:id
 * Get a single company by ID (optional - for future use)
 */
app.get("/api/companies/:id", async (req, res) => {
  try {
    const db = getDatabase();
    const collection = db.collection("companies");
    const { ObjectId } = await import("mongodb");

    const company = await collection.findOne({
      _id: new ObjectId(req.params.id),
    });

    if (!company) {
      return res.status(404).json({ error: "Company not found" });
    }

    res.json(company);
  } catch (error) {
    console.error("Error fetching company:", error);
    res.status(500).json({ error: "Failed to fetch company" });
  }
});

// Start server
async function startServer() {
  try {
    await connectToDatabase();

    app.listen(PORT, () => {
      console.log(`✓ Server running on http://localhost:${PORT}`);
      console.log(`✓ API available at http://localhost:${PORT}/api`);
    });
  } catch (error) {
    console.error("Failed to start server:", error);
    process.exit(1);
  }
}

// Graceful shutdown
process.on("SIGINT", async () => {
  console.log("\nShutting down gracefully...");
  await closeDatabase();
  process.exit(0);
});

process.on("SIGTERM", async () => {
  console.log("\nShutting down gracefully...");
  await closeDatabase();
  process.exit(0);
});

startServer();

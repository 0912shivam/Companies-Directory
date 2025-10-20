import { MongoClient } from "mongodb";
import dotenv from "dotenv";

dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI || "mongodb://localhost:27017";
const DB_NAME = process.env.DB_NAME || "companies_directory";

// Sample companies data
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

async function seedDatabase() {
  const client = new MongoClient(MONGODB_URI);

  try {
    await client.connect();
    console.log("✓ Connected to MongoDB");

    const db = client.db(DB_NAME);
    const collection = db.collection("companies");

    // Clear existing data
    await collection.deleteMany({});
    console.log("✓ Cleared existing data");

    // Insert sample data
    const result = await collection.insertMany(sampleCompanies);
    console.log(`✓ Inserted ${result.insertedCount} companies`);

    // Create indexes
    await collection.createIndex({ name: "text", description: "text" });
    await collection.createIndex({ industry: 1 });
    await collection.createIndex({ location: 1 });
    await collection.createIndex({ founded_year: 1 });
    await collection.createIndex({ employee_count: 1 });
    console.log("✓ Created indexes");

    console.log("\n✅ Database seeded successfully!");
  } catch (error) {
    console.error("❌ Error seeding database:", error);
    process.exit(1);
  } finally {
    await client.close();
    console.log("✓ Disconnected from MongoDB");
  }
}

seedDatabase();

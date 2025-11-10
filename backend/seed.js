import dotenv from "dotenv";
import mongoose from "mongoose";
import connectDB from "./config/db.js";
import Property from "./models/Property.js";

dotenv.config();

const seedProperties = async () => {
  try {
    await connectDB();

    // Clear existing data (optional)
    await Property.deleteMany();

    const properties = [
      // 🏙️ Urban Apartments
      {
        title: "2BHK Apartment in Kothrud",
        location: "Pune, Maharashtra",
        price: 15000,
        status: "available",
      },
      {
        title: "1BHK Flat in Andheri West",
        location: "Mumbai, Maharashtra",
        price: 25000,
        status: "available",
      },
      {
        title: "3BHK Apartment near Hinjewadi IT Park",
        location: "Pune, Maharashtra",
        price: 45000,
        status: "available",
      },
      {
        title: "Studio Apartment near Koregaon Park",
        location: "Pune, Maharashtra",
        price: 12000,
        status: "available",
      },
      {
        title: "2BHK Flat near Ghatkopar Metro",
        location: "Mumbai, Maharashtra",
        price: 22000,
        status: "available",
      },

      // 🏡 Luxury Villas
      {
        title: "Luxury Villa in Lonavala Hills",
        location: "Lonavala, Maharashtra",
        price: 95000,
        status: "available",
      },
      {
        title: "Modern 4BHK Villa with Pool",
        location: "Goa",
        price: 120000,
        status: "available",
      },
      {
        title: "Lakeview Villa in Lavasa City",
        location: "Lavasa, Maharashtra",
        price: 80000,
        status: "available",
      },

      // 🌾 Farmhouses & Retreats
      {
        title: "Farmhouse near Nashik Vineyards",
        location: "Nashik, Maharashtra",
        price: 55000,
        status: "available",
      },
      {
        title: "Countryside Cottage near Alibaug Beach",
        location: "Alibaug, Maharashtra",
        price: 60000,
        status: "available",
      },

      // 🏢 Commercial Spaces
      {
        title: "Office Space in Baner",
        location: "Pune, Maharashtra",
        price: 70000,
        status: "available",
      },
      {
        title: "Retail Shop near MG Road",
        location: "Bengaluru, Karnataka",
        price: 50000,
        status: "available",
      },

      // 🏘️ Affordable Housing
      {
        title: "1RK Flat for Students",
        location: "Aundh, Pune",
        price: 8000,
        status: "available",
      },
      {
        title: "Budget 2BHK near Railway Station",
        location: "Thane, Maharashtra",
        price: 10000,
        status: "available",
      },
    ];

    await Property.insertMany(properties);
    console.log("✅ 14 sample properties added successfully!");
    process.exit(0);
  } catch (err) {
    console.error("❌ Error seeding data:", err);
    process.exit(1);
  }
};

seedProperties();

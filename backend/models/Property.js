import mongoose from "mongoose";

const propertySchema = new mongoose.Schema({
  title: String,
  location: String,
  price: Number,
  status: { type: String, enum: ["available","rented","sold"], default: "available" },
  owner: { type: mongoose.Schema.Types.ObjectId, ref: "User" }
});

const Property = mongoose.models.Property || mongoose.model("Property", propertySchema);
export default Property;

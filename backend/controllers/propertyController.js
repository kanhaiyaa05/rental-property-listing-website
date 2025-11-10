import Property from "../models/Property.js";

export const getProperties = async (req, res) => {
  const props = await Property.find();
  res.json(props);
};

export const buyProperty = async (req, res) => {
  const { id } = req.params;
  const property = await Property.findById(id);
  if (!property) return res.status(404).json({ message: "Not found" });

  property.status = "sold";
  property.owner = req.user._id;
  await property.save();

  res.json({ message: "Property bought successfully", property });
};

// ✅ New: Add Property
export const addProperty = async (req, res) => {
  try {
    const { title, location, price } = req.body;
    const property = await Property.create({ title, location, price, status: "available" });
    res.status(201).json(property);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

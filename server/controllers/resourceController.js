import mongoose from "mongoose";
import Resource from "../models/Resource.js";

export async function getResources(req, res) {
  try {
    const filter = {};
    if (req.query.category) filter.category = req.query.category;
    if (req.query.search) filter.title = { $regex: String(req.query.search).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), $options: "i" };
    const resources = await Resource.find(filter).sort({ dateAdded: -1 });
    res.json({ count: resources.length, resources });
  } catch (error) {
    res.status(500).json({ message: "Could not load resources.", error: error.message });
  }
}

export async function getResource(req, res) {
  if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: "Invalid resource ID." });
  const resource = await Resource.findById(req.params.id);
  if (!resource) return res.status(404).json({ message: "Resource not found." });
  res.json({ resource });
}

function validateResource(body) {
  const { title, category, description, contactNumber = "", websiteLink = "" } = body;
  if (!title?.trim() || !category || !description?.trim()) return "Title, category and description are required.";
  if (description.trim().length < 20) return "Description must contain at least 20 characters.";
  if (websiteLink && !/^https?:\/\/.+\..+/.test(websiteLink)) return "Enter a valid website URL beginning with http:// or https://.";
  if (String(contactNumber).length > 40) return "Contact number is too long.";
  return null;
}

export async function createResource(req, res) {
  const issue = validateResource(req.body);
  if (issue) return res.status(400).json({ message: issue });
  try {
    const resource = await Resource.create(req.body);
    res.status(201).json({ message: "Resource created.", resource });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
}

export async function updateResource(req, res) {
  if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: "Invalid resource ID." });
  const issue = validateResource(req.body);
  if (issue) return res.status(400).json({ message: issue });
  try {
    const resource = await Resource.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!resource) return res.status(404).json({ message: "Resource not found." });
    res.json({ message: "Resource updated.", resource });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
}

export async function deleteResource(req, res) {
  if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: "Invalid resource ID." });
  const resource = await Resource.findByIdAndDelete(req.params.id);
  if (!resource) return res.status(404).json({ message: "Resource not found." });
  res.json({ message: "Resource deleted." });
}

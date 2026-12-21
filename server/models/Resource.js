import mongoose from "mongoose";

export const RESOURCE_CATEGORIES = [
  "Women's Rights",
  "Government Schemes",
  "Helplines",
  "Support Organizations"
];

const resourceSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true, maxlength: 140 },
  category: { type: String, required: true, enum: RESOURCE_CATEGORIES },
  description: { type: String, required: true, minlength: 20, maxlength: 5000, trim: true },
  contactNumber: { type: String, trim: true, default: "" },
  websiteLink: {
    type: String, trim: true, default: "",
    validate: {
      validator: value => !value || /^https?:\/\/.+\..+/.test(value),
      message: "Website link must be a valid http or https URL."
    }
  },
  dateAdded: { type: Date, default: Date.now }
}, { timestamps: true });

export default mongoose.model("Resource", resourceSchema);

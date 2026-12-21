import "dotenv/config";
import mongoose from "mongoose";
import Resource from "../models/Resource.js";

const demoResources = [
  { title: "Understanding Women's Legal Rights", category: "Women's Rights", description: "An introductory demo resource about learning where to find reliable legal information and how to seek qualified assistance. Replace this entry with details checked on an official legal services website.", websiteLink: "https://nalsa.gov.in" },
  { title: "Workplace Equality and Safety", category: "Women's Rights", description: "A demo awareness resource about workplace dignity, equality and understanding official complaint and support channels. Verify current legal guidance through official government sources before publishing.", websiteLink: "https://www.india.gov.in" },
  { title: "Women-focused Government Benefits", category: "Government Schemes", description: "A demo directory entry directing visitors to official government portals to check current women-focused schemes, eligibility rules, documents and application processes.", websiteLink: "https://www.india.gov.in" },
  { title: "Official Government Scheme Directory", category: "Government Schemes", description: "A demo resource encouraging visitors to verify scheme details, eligibility, application dates and benefits on official government websites rather than relying on third-party summaries.", websiteLink: "https://www.myscheme.gov.in" },
  { title: "Emergency Response Information", category: "Helplines", description: "Demo entry only. Add a currently verified helpline number and its service scope after checking the relevant official government website. In an immediate emergency, contact local emergency services.", websiteLink: "https://112.gov.in" },
  { title: "Women Support Helpline Information", category: "Helplines", description: "Demo entry only. Confirm the current official number, availability, language support and service coverage from an official government source before making this resource public.", websiteLink: "https://www.india.gov.in" },
  { title: "National Legal Services Authority", category: "Support Organizations", description: "Official legal services institution information. Visitors can use the official website to learn about legal aid services, eligibility and how to contact the appropriate legal services authority.", websiteLink: "https://nalsa.gov.in" },
  { title: "Government Services Information Portal", category: "Support Organizations", description: "A starting point for finding official government information and service links. Check each linked service's responsible department and current contact information before relying on it.", websiteLink: "https://www.india.gov.in" }
];

try {
  await mongoose.connect(process.env.MONGO_URI);
  const count = await Resource.countDocuments();
  if (count) {
    console.log(`Resources collection already contains ${count} records. No demo data added.`);
  } else {
    await Resource.insertMany(demoResources);
    console.log("Added 8 demo resources. Verify and replace demo information before public launch.");
  }
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
} finally {
  await mongoose.disconnect();
}

import cloudinary from "cloudinary";
import dotenv from "dotenv";

dotenv.config();

console.log("🔎 CLOUDINARY ENV CHECK:", {
  name: process.env.CLOUDINARY_NAME,
  key: process.env.CLOUDINARY_API_KEY,
  secret: process.env.CLOUDINARY_API_SECRET ? "SECRET OK" : "SECRET MISSING",
});

cloudinary.v2.config({
  cloud_name: process.env.CLOUDINARY_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

export default cloudinary;

//Any file that imports this config can upload images

//You don’t repeat credentials

//  Secrets stay in one place
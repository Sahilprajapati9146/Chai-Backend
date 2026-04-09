import dotenv from "dotenv";
dotenv.config();
import {v2 as cloudinary} from "cloudinary"
import fs from "fs"

cloudinary.config({ 
        cloud_name: process.env.CLOUDINARY_CLOUD_NAME, 
        api_key: process.env.CLOUDINARY_API_KEY, 
        api_secret: process.env.CLOUDINARY_API_SECRET, // Click 'View API Keys' above to copy your API secret
    });

const uploadOnCloudinary = async (localFilePath) => {
    try {
        if(!localFilePath) return null
        // Upload File On Cloudinary
        const response = await cloudinary.uploader.upload(localFilePath , {
            resource_type: "auto"
        })
        // File Has Been Uploaded Successfull
        // console.log("File Uploaded Successfully", response.url)
        fs.unlinkSync(localFilePath)
        return response

    } catch (error) {
        console.log("❌ Cloudinary Error:", error);
        fs.unlinkSync(localFilePath) //Remove the locally saved temporary files the upload option got failed
        return null
    }
    
}

const deleteFromCloudinary = async (imageUrl) => {
    try {
        if (!imageUrl) return null

        // Extract public_id from URL
        const parts = imageUrl.split("/")
        const fileName = parts[parts.length - 1] // abc123.jpg
        const publicId = fileName.split(".")[0]  // abc123

        const result = await cloudinary.uploader.destroy(publicId)

        return result
    } catch (error) {
        console.log("Error deleting image from Cloudinary:", error)
        return null
    }
}



export {uploadOnCloudinary, deleteFromCloudinary}

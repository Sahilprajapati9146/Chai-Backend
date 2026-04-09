// This a is a test file for print response in file of cloudinary.js in utils

import { uploadOnCloudinary } from "./src/utils/cloudinary.js";

const testUpload = async () => {
    // Replace 'test.jpg' with a real file path on your computer
    const result = await uploadOnCloudinary("./test.png");
    
    if (result) {
        console.log("Full Response Object:", result);
    } else {
        console.log("Upload failed.");
    }
};

testUpload();
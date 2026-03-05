import { v2 as cloudinary } from "cloudinary";

export const uploadToCloudinary = async (files: any, folderPath?: string) => {
  try {
    const uploadPromises = files.map(
      (file: any) =>
        new Promise((resolve, reject) => {
          const uploadOptions: any = {
            resource_type: "image",
            fetch_format: "webp",
            quality: "auto",
            flags: "progressive",
          };

          // Add folder if provided
          if (folderPath) {
            uploadOptions.folder = folderPath;
          }

          cloudinary.uploader
            .upload_stream(uploadOptions, (error, result) => {
              if (error) return reject(error);
              if (!result) return reject(new Error("Upload failed"));
              resolve({
                url: result.secure_url,
                public_id: result.public_id,
              });
            })
            .end(file.buffer);
        }),
    );

    const results = await Promise.allSettled(uploadPromises);
    const successfulUploads = results
      .filter((result) => result.status === "fulfilled")
      .map((result: any) => result.value);

    return successfulUploads;
  } catch (error) {
    console.error("Error uploading to Cloudinary:", error);
    return [];
  }
};

// import multer from "multer";
// import path from "path";
// import fs from "fs";
// import { Request } from "express";

// // Pastikan folder uploads ada
// const uploadPath = path.join(__dirname, "../../uploads");

// if (!fs.existsSync(uploadPath)) {
//   fs.mkdirSync(uploadPath, { recursive: true });
// }
// const storage = multer.diskStorage({
//   destination: (req: Request, file, cb) => {
//     cb(null, uploadPath);
//   },
//   filename: (req: Request, file, cb) => {
//     const uniqueName =
//       Date.now() + "-" + Math.round(Math.random() * 1e9);
//     const ext = path.extname(file.originalname);
//     cb(null, uniqueName + ext);
//   },
// });

// export const upload = multer({
//   storage,
//   limits: { fileSize: 20 * 1024 * 1024 }, // limit 20mb
// });

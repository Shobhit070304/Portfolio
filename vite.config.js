import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import fs from "fs";

// Sync uploaded resume and generated project images into assets
try {
  const brainDir = "C:/Users/Shobhit sharma/.gemini/antigravity-ide/brain/e2a94ba2-505d-4bb4-b3d8-77e7cd487d0c";
  const assetsDir = path.resolve(__dirname, "./src/assets");
  const publicDir = path.resolve(__dirname, "./public");

  const filesToSync = [
    { src: path.join(brainDir, ".user_uploaded/media_1791185134667.pdf"), destName: "Resume_Shobhit.pdf" },
    { src: path.join(brainDir, "buildscape_preview_1791185515895.jpg"), destName: "buildscape.jpg" },
    { src: path.join(brainDir, "storii_preview_1791185543069.jpg"), destName: "storii.jpg" },
  ];

  for (const { src, destName } of filesToSync) {
    if (fs.existsSync(src)) {
      if (!fs.existsSync(assetsDir)) fs.mkdirSync(assetsDir, { recursive: true });
      fs.copyFileSync(src, path.join(assetsDir, destName));
      if (fs.existsSync(publicDir)) {
        fs.copyFileSync(src, path.join(publicDir, destName));
      }
    }
  }
} catch {
  // Gracefully fallback
}

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));


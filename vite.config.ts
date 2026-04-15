import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  const apiUrl =
    env.NEXT_PUBLIC_API_URL ||
    env.VITE_STRAPI_URL ||
    "https://dreams-cms-zyn8.onrender.com";

  return {
    server: {
      host: "0.0.0.0",
      port: 3000,
    },
    plugins: [react()],
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "./src"),
      },
    },
    define: {
      "process.env.NEXT_PUBLIC_API_URL": JSON.stringify(apiUrl),
    },
  };
});

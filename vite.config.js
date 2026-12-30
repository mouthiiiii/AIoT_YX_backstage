import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import mkcert from "vite-plugin-mkcert"; // 讓專案有https

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  // 展示模式不需要 https，也避免 mkcert 在 CI 或沒裝憑證的電腦上出錯
  plugins: mode === "demo" ? [vue()] : [vue(), mkcert()],
  server: {
    port: 1002
  },
  base: './',
  // 展示模式（--mode demo）：所有 API 改用瀏覽器內的模擬後端（src/demo/mockApi.js），
  // 不會連到任何真實後端
  define: mode === "demo"
    ? {
        "import.meta.env.VITE_DEMO": JSON.stringify("true"),
        "import.meta.env.VITE_API_BASE": JSON.stringify("/demo-api/"),
      }
    : {},
}));

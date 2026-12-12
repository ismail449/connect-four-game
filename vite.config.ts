import { reactRouter } from "@react-router/dev/vite";
import { defineConfig } from "vite";
import devtoolsJson from "vite-plugin-devtools-json";
import svgr from "vite-plugin-svgr";

export default defineConfig({
  plugins: [reactRouter(), svgr(), devtoolsJson()],
  resolve: {
    tsconfigPaths: true,
  },
});

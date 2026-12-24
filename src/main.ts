import "@unwreck/core/css";
import "@unwreck/core/palettes/unburnt";
import "@unwreck/core/palettes/unlit";
import "@unwreck/core/reset";
import "@unwreck/core/fonts.css";
import "@fontsource-variable/ibm-plex-sans/wght.css";
import "@fontsource/ubuntu-mono/latin-400.css";
import "@fontsource/ubuntu-mono/latin-700.css";
import { createApp } from "vue";
import { router } from "./router";

import "./style.css";
import App from "./App.vue";

createApp(App).use(router).mount("#app");

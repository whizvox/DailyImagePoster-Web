import CreatePostView from "@/views/CreatePostView.vue";
import DebugView from "@/views/DebugView.vue";
import SettingsView from "@/views/SettingsView.vue";
import { createRouter, createWebHistory } from "vue-router";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: "/",
      alias: "/create",
      name: "createPost",
      component: CreatePostView,
    },
    {
      path: "/settings",
      name: "settings",
      component: SettingsView,
    },
    {
      path: "/debug",
      name: "debug",
      component: DebugView,
    },
  ],
});

export default router;

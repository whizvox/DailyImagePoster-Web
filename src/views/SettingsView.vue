<template>
  <h1 class="mb-3">Settings</h1>
  <div>
    <h2 class="text-end">Backend Server</h2>
    <div class="formgroup">
      <label for="settings-server-url">Backend Server URL</label>
      <div class="flex gap-1">
        <input
          type="text"
          id="settings-server-url"
          class="grow"
          v-model="serverUrl"
          @change="
            () => {
              serverUrlStorage = serverUrl;
            }
          "
        />
        <button type="button" @click="testConnection">Test Connection</button>
      </div>
      <div class="formerror" :class="serverUrlFeedback === null ? null : 'show'">
        {{ serverUrlFeedback ?? "no error" }}
      </div>
    </div>
    <div>
      <div class="flex gap-1 items-end">
        <div class="formgroup flex-1">
          <label for="settings-login-username">Username</label>
          <input type="text" id="settings-login-username" v-model="username" />
        </div>
        <div class="formgroup flex-1">
          <label for="settings-login-password">Password</label>
          <input type="password" id="settings-login-password" v-model="password" />
        </div>
        <button type="button" @click="login">Log In</button>
      </div>
      <div class="formerror" :class="loginFeedback === null ? null : 'show'">
        {{ loginFeedback ?? "no error" }}
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import api from "@/api";
import { useLocalStorage } from "@vueuse/core";
import { AxiosError } from "axios";
import Cookies from "universal-cookie";
import { ref, type Ref } from "vue";

const serverUrlStorage = useLocalStorage("backendServerUrl", "");

const serverUrl: Ref<string> = ref(serverUrlStorage.value);
const serverUrlFeedback: Ref<string | null> = ref(null);
const serverUrlError: Ref<boolean> = ref(false);
const username: Ref<string> = ref("");
const password: Ref<string> = ref("");
const loginFeedback: Ref<string | null> = ref(null);

async function testConnection() {
  if (serverUrl.value !== "") {
    serverUrlFeedback.value = null;
    const res = await api.sendRequest("get", "/");
    if (res.status === 200 && res.data.status === 200) {
      serverUrlFeedback.value = "Connection successful!";
      serverUrlError.value = false;
    } else {
      serverUrlFeedback.value = "Could not connect!";
      serverUrlError.value = true;
    }
  }
}

async function login() {
  loginFeedback.value = null;
  try {
    const res = await api.sendRequest("post", "/user/login", {
      useAccessToken: false,
      config: { auth: { username: username.value, password: password.value } },
    });
    new Cookies().set("ACCESS_TOKEN", res.data.data.token, {
      expires: new Date(res.data.data.expires),
    });
    loginFeedback.value = `Successfully logged in.`;
  } catch (err) {
    if (err instanceof AxiosError) {
      if (err.status === 401) {
        loginFeedback.value = "Invalid username or password.";
      } else {
        loginFeedback.value = `Could not login: [${err.status}] ${err.response?.data ?? err.toJSON()}`;
      }
    }
    throw err;
  }
}
</script>

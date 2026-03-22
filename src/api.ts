import { useLocalStorage } from "@vueuse/core";
import axios, { AxiosError, type AxiosRequestConfig, type AxiosResponse } from "axios";
import Cookies from "universal-cookie";
import { toastStore } from "./store/toast-store";
import { Toast } from "./util/toast";

type Method = "get" | "post" | "put" | "delete";

const getApiUrl = (endpoint?: string): string | null => {
  let url = useLocalStorage("backendServerUrl", "").value;
  if (url === "") {
    return null;
  }
  if (endpoint === undefined) {
    return url;
  }
  if (url.endsWith("/")) {
    url = url.substring(0, url.length - 1);
  }
  if (!endpoint.startsWith("/")) {
    endpoint = "/" + endpoint;
  }
  return url + endpoint;
};

const setApiUrl = (newUrl: string) => {
  useLocalStorage("backendServerUrl", "").value = newUrl;
};

const isLoggedIn = (): boolean => {
  const cookies = new Cookies();
  const accessToken = cookies.get("ACCESS_TOKEN");
  return accessToken !== undefined;
};

const sendRequest = (
  method: Method,
  endpoint: string,
  options: {
    baseUrl?: string;
    params?: { [key: string]: string } | string;
    data?: { [key: string]: string } | URLSearchParams | FormData;
    useAccessToken?: boolean;
    config?: AxiosRequestConfig;
  } = {},
): Promise<AxiosResponse> => {
  if (options.baseUrl === undefined) {
    const backendServerUrl = getApiUrl();
    if (backendServerUrl === null) {
      throw new Error("Cannot make request");
    }
    options.baseUrl = backendServerUrl;
  }
  const config: AxiosRequestConfig = {
    method,
    baseURL: options.baseUrl,
    url: endpoint,
    ...(options.params && { params: options.params }),
    ...(options.data && { data: options.data }),
    ...options.config,
  };
  if (options.useAccessToken === undefined || options.useAccessToken) {
    const cookies = new Cookies();
    const accessToken = cookies.get("ACCESS_TOKEN");
    if (accessToken !== undefined) {
      config.headers = { Authorization: `Bearer ${accessToken}` };
    }
  }
  return axios(config);
};

const toastify = async (action: () => Promise<unknown>, titleIfFail: string) => {
  try {
    await action();
  } catch (err) {
    if (err instanceof AxiosError) {
      if (err.response !== undefined) {
        let body;
        if (err.response.data.message === undefined) {
          body = `[${err.response.status}] ${err.response.data.type}`;
        } else {
          body = `[${err.response.status}] ${err.response.data.type}: ${err.response.data.message}`;
        }
        toastStore.addToast(new Toast(titleIfFail, body, "warning"));
      } else if (err.request !== undefined) {
        toastStore.addToast(new Toast(titleIfFail, "No response from server.", "error"));
      }
      console.log(err.toJSON());
    } else {
      toastStore.addToast(new Toast(titleIfFail, "See the console for more details.", "error"));
      console.log(err);
    }
  }
};

export default { getApiUrl, setApiUrl, isLoggedIn, sendRequest, toastify };

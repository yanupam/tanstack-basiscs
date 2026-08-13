import axios, { type AxiosInstance } from "axios";

export class BaseApiService {
  protected client: AxiosInstance;

  constructor(baseURL: string) {
    this.client = axios.create({ baseURL });

    this.client.interceptors.request.use((config) => {
      const token = localStorage.getItem("token");
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
      return config;
    });
  }
}

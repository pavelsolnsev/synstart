import axios from 'axios';

export default function (context, inject) {
  const axiosConfig = {
    baseURL: process.env.baseUrl,
    headers: {
      Accept: 'application/vnd.api+json',
      'Content-Type': 'application/json',
    },
  };

  const baseAxios = axios.create(axiosConfig);

  baseAxios.interceptors.request.use(
    (config) => {
      if (context.store.state.auth.access_token && !config.params?.externalToken) {
        // eslint-disable-next-line no-param-reassign
        config.headers.Authorization = `Bearer ${context.store.state.auth.access_token}`;
      }

      return config;
    },
    (error) => Promise.reject(error),
  );

  baseAxios.interceptors.response.use(
    (response) => response,

    (error) => {
      const message = error.response?.data?.error?.message;
      if (process.client && message) {
        window.$nuxt.$root.$emit('toast', {
          type: 'error',
          text: message,
        });
      }

      // Any status codes that falls outside the range of 2xx cause this function to trigger
      // Do something with response error
      return Promise.reject(error);
    },
  );

  inject('baseAxios', baseAxios);
}

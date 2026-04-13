/* eslint-disable camelcase */

// expose the store, axios client and redirect method from the Nuxt context
export default function axiosWrapper({ store, app: { $axios } }) {
  const IGNORED_PATHS = [
    'public/registration',
    'auth/api/sid/v1/public/logout',
    'auth/api/sid/v1/public/authorization/token/access/refresh',
  ];

  $axios.onRequest((config) => {
    // check if the user is authenticated
    if (store.state.auth.access_token) {
      // set the Authorization header using the access token
      // eslint-disable-next-line no-param-reassign
      config.headers.Authorization = `Bearer ${store.state.auth.access_token}`;
    }

    return config;
  });

  $axios.onError(
    (error) =>
      // eslint-disable-next-line no-async-promise-executor,implicit-arrow-linebreak
      new Promise(async (resolve, reject) => {
        // ignore certain paths (i.e. paths relating to authentication)
        const isIgnored = IGNORED_PATHS.some((path) => error.config.url.includes(path));
        // get the status code from the response
        const statusCode = error.response ? error.response.status : -1;
        const route = window.location.pathname;
        // only handle authentication errors or errors involving the validity of the token
        if ((statusCode === 401 || statusCode === 422 || statusCode === 403) && !isIgnored && route !== '/') {
          await store.dispatch('auth/logout');
        }

        // ignore all other errors, let component or other error handlers handle them
        return reject(error);
      }),
  );
}

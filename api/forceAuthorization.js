// Метод для обновления проекта

// eslint-disable-next-line camelcase
export default async function forceAuthorization(forceAuthToken) {
  // eslint-disable-next-line no-undef
  const response = await $nuxt.context.$baseAxios.get(`v1/auth/token?force_auth_token=${forceAuthToken}`);
  return response;
}

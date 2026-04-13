// Метод для обновления проекта

export default async function register(requestData) {
  // eslint-disable-next-line max-len
  // eslint-disable-next-line no-undef
  const response = await $nuxt.context.$baseAxios.post('v1/auth/register', requestData);
  return response.data;
}

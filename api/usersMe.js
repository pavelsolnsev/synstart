// Метод для обновления проекта
export default async function usersMe() {
  // eslint-disable-next-line no-undef
  const response = await $nuxt.context.$baseAxios.get('v1/users/me');
  return response.data;
}

// Метод проверки уникальности пользователя

export default async function uniqueUserData({ email }) {
  // eslint-disable-next-line no-undef
  const response = await $nuxt.context.$baseAxios.get(`v1/auth/unique?email=${email}`);
  return response.data;
}

// Метод для обновления проекта

export default async function updateUserData(requestData = {}, userId) {
  // eslint-disable-next-line max-len
  // eslint-disable-next-line no-undef
  const response = await $nuxt.context.$baseAxios.patch(`v1/users/${userId}`, requestData);
  return response.data;
}

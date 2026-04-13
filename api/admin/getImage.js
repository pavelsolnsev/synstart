// Метод для создания проекта

export default async function getImage(url) {
  // eslint-disable-next-line no-undef
  const response = await $nuxt.context.$baseAxios.post(url);
  return response.data.data;
}

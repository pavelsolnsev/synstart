// Метод для обновления проекта

export default async function gertIndustriesList(include) {
  // eslint-disable-next-line no-undef
  const response = await $nuxt.context.$baseAxios.get(`v1/admin/industries?include=${include}`);
  return response.data.data;
}

// Метод для создания проекта

export default async function togglePartner(id) {
  // eslint-disable-next-line no-undef
  const response = await $nuxt.context.$baseAxios.put(`v1/admin/partners/toggle/${id}`);
  return response.data;
}

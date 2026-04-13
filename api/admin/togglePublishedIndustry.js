// Метод для создания проекта

export default async function toggleIndustry(id) {
  // eslint-disable-next-line no-undef
  const response = await $nuxt.context.$baseAxios.put(`v1/admin/industries/toggle/${id}`, {});
  return response.data;
}

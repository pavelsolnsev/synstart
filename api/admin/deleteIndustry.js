// Метод для создания проекта

export default async function deleteIndustry(id) {
  // eslint-disable-next-line no-undef
  const response = await $nuxt.context.$baseAxios.delete(`v1/admin/industries/delete/${id}`);
  return response.data.data;
}

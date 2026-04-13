// Метод для создания проекта

export default async function toggleProfession(id) {
  // eslint-disable-next-line no-undef
  const response = await $nuxt.context.$baseAxios.put(`v1/admin/professions/toggle/${id}`, {});
  return response.data.data;
}

// Метод для создания проекта

export default async function deleteProfession(id) {
  // eslint-disable-next-line no-undef
  const response = await $nuxt.context.$baseAxios.delete(`v1/admin/professions/delete/${id}`);
  return response.data.data;
}

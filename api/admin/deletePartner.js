// Метод для создания проекта

export default async function deletePartner(id) {
  // eslint-disable-next-line no-undef
  const response = await $nuxt.context.$baseAxios.delete(`v1/admin/partners/delete/${id}`);
  return response.data.data;
}

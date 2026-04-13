// Метод для создания проекта

export default async function updateProfession(requestData) {
  // eslint-disable-next-line no-undef
  const response = await $nuxt.context.$baseAxios.put('v1/admin/professions/update', requestData);
  return response.data.data;
}

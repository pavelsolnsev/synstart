// Метод для создания проекта

export default async function setProfessionsStore(requestData) {
  // eslint-disable-next-line no-undef
  const response = await $nuxt.context.$baseAxios.post('v1/admin/professions/store', requestData);
  return response.data.data;
}

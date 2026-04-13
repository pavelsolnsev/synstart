// Метод для создания проекта

export default async function setIndustriesStore(requestData) {
  // eslint-disable-next-line no-undef
  const response = await $nuxt.context.$baseAxios.post('v1/admin/industries/store', requestData);
  return response.data.data;
}

// Метод для создания проекта

export default async function setPartnerStore(requestData) {
  // eslint-disable-next-line no-undef
  const response = await $nuxt.context.$baseAxios.post('v1/admin/partners/store', requestData);
  return response.data.data;
}

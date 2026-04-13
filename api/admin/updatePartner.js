// Метод для создания проекта

export default async function updatePartner(requestData) {
  // eslint-disable-next-line no-undef
  const response = await $nuxt.context.$baseAxios.put('v1/admin/partners/update', requestData);
  return response.data.data;
}

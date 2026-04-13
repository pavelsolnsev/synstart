// Метод для создания проекта

export default async function updateIndustry(requestData) {
  // eslint-disable-next-line no-undef
  const response = await $nuxt.context.$baseAxios.put('v1/admin/industries/update', requestData);
  return response.data.data;
}

// Метод для обновления проекта

export default async function getPartnersList() {
  // eslint-disable-next-line no-undef
  const response = await $nuxt.context.$baseAxios.get('v1/partners');
  return response.data.data;
}

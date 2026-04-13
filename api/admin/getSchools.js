// Метод для создания проекта

export default async function getSchools() {
  // eslint-disable-next-line no-undef
  const response = await $nuxt.context.$baseAxios.get('v1/schools');
  return response.data.data;
}

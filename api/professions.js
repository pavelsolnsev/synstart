// Метод получения списка индустрий

export default async function getProfessions(slug) {
  let param = '';
  if (slug) {
    param = `industries/${slug}/`;
  }

  // eslint-disable-next-line no-undef
  const response = await $nuxt.context.$baseAxios.get(`v1/${param}professions?include=industries`);
  return response.data.data;
}

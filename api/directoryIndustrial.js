// Метод получения списка индустрий

export default async function getDirectoryIndustrial(slug) {
  let param = '';
  if (slug) {
    param = `${slug}?include=directions`;
  }

  // eslint-disable-next-line no-undef
  const response = await $nuxt.context.$baseAxios.get(`v1/industries/${param}`);
  return response.data.data;
}

// Метод получения списка индустрий

export default async function getProfessionDetail(id) {
  // eslint-disable-next-line no-undef
  const response = await $nuxt.context.$baseAxios.get(
    `v1/professions/${id}?include=specializations,subjects,professionSkills,inclinations,duties`,
  );
  return response.data.data;
}

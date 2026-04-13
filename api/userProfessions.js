// Метод получения списка индустрий

export default async function getUserProfessions() {
  // eslint-disable-next-line no-undef
  const response = await $nuxt.context.$baseAxios.get(
    'v1/users/professions?include=specializations,subjects,professionSkills,inclinations,duties',
  );
  return response.data.data;
}

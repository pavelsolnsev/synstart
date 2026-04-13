// Метод для создания проекта

export default async function userSkills() {
  // eslint-disable-next-line no-undef
  const response = await $nuxt.context.$baseAxios.get('v1/users/skills');
  return response.data.data;
}

// Метод для обновления проекта

export default async function quizList(requestData) {
  // eslint-disable-next-line no-undef
  const prefix = process.env.ADMIN_API_PREFIX || 'demo-adm';
  const response = await $nuxt.context.$baseAxios.get(`${prefix}/api/quiz/${requestData}`);
  return response.data;
}

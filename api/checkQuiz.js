// Метод для обновления проекта

export default async function saveQuiz(path) {
  // eslint-disable-next-line max-len
  // eslint-disable-next-line no-undef
  const response = await $nuxt.context.$baseAxios.get(`v1/quizzes${path}`);
  return response.data;
}

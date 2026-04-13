// Метод для обновления проекта

export default async function firstQuiz() {
  // eslint-disable-next-line no-undef
  const response = await $nuxt.context.$baseAxios.get('v1/quizzes/main?include=questions');
  return response.data;
}

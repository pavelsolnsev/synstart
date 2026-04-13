export default async function saveTest(testId, requestData) {
  // eslint-disable-next-line max-len
  // eslint-disable-next-line no-undef
  const response = await $nuxt.context.$baseAxios.post(`v1/tests/${testId}`, { questions: requestData });
  return response.data;
}

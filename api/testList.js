export default async function testList(testId) {
  let id = '';
  if (testId) {
    id = `/${testId}`;
  }
  // eslint-disable-next-line max-len
  // eslint-disable-next-line no-undef
  const response = await $nuxt.context.$baseAxios.get(`v1/tests${id}`);
  return response.data;
}

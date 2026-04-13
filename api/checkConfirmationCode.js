export default async function checkConfirmationCode(requestData) {
  const origin = process.env.CODE_SERVICE_ORIGIN || '';
  if (!origin) {
    return { success: false, message: 'Demo: CODE_SERVICE_ORIGIN is not set' };
  }
  const url = `${String(origin).replace(/\/$/, '')}/code-service/api/v1/public/code/check`;
  // eslint-disable-next-line no-undef
  const response = await $nuxt.context.$baseAxios.post(url, requestData);
  return response.data;
}

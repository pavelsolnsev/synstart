// Метод получения продуктов по фильтру: products/list

export default async function upload(request) {
  // eslint-disable-next-line no-undef
  const response = await $nuxt.context.$baseAxios.post('v1/admin/storage/upload', request);
  return response.data;
}

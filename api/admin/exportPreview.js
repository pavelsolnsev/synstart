/* eslint-disable camelcase */
/* eslint-disable max-len */
// Метод для создания проекта

export default async function exportPreview(queryParams, perPage, currentPage) {
  let params = '';
  const rapamsList = Object.keys(queryParams).filter((parameter) => queryParams[parameter]);
  rapamsList.forEach((key, i) => {
    const isLastItem = rapamsList.length - 1 !== i ? '&' : '';
    if (queryParams[key]) params = `${params}filter[${key}]=${queryParams[key]}${isLastItem}`;
  });

  // eslint-disable-next-line no-undef
  const response = await $nuxt.context.$baseAxios.get(
    `v1/admin/export/preview?${params}&perPage=${perPage}&page=${currentPage}`,
  );
  return response.data.data.users;
}

// Метод для создания проекта

export default async function exportUsers(requestData) {
  let params = '';
  const rapamsList = Object.keys(requestData).filter((parameter) => requestData[parameter]);
  rapamsList.forEach((key, i) => {
    const isLastItem = rapamsList.length - 1 !== i ? '&' : '';
    if (requestData[key]) params = `${params}filter[${key}]=${requestData[key]}${isLastItem}`;
  });

  // eslint-disable-next-line no-undef
  const response = await $nuxt.context.$baseAxios.get(`v1/admin/export/users?${params}`);
  return response.data.data;
}

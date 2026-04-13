// Подсказки адресов DaData. Без DADATA_TOKEN возвращается пустой список (демо без секретов).
export default async function filterPlaces(search) {
  const token = process.env.DADATA_TOKEN || '';
  if (!token) {
    return { suggestions: [] };
  }
  // eslint-disable-next-line no-undef
  const response = await $nuxt.context.$baseAxios({
    method: 'post',
    url: 'https://suggestions.dadata.ru/suggestions/api/4_1/rs/suggest/address',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
      Authorization: `Token ${token}`,
    },
    data: {
      query: search,
      from_bound: { value: 'city' },
      to_bound: { value: 'settlement' },
    },
    params: { externalToken: true },
  });
  return response.data;
}

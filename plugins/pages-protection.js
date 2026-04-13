// eslint-disable-next-line consistent-return
export default function ({ store }) {
  const route = window.location.pathname;
  if (!store.getters['auth/isAuthenticated'] && route !== '/' && !route.includes('convention')) {
    return window.location.replace('/');
  }
}

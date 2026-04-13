/* eslint-disable camelcase */
// eslint-disable-next-line import/prefer-default-export
export const actions = {
  // https://nuxtjs.org/guide/vuex-store/#the-nuxtserverinit-action
  // automatically refresh the access token on the initial request to the server, if possible
  async nuxtServerInit({ dispatch, state }) {
    const { access_token } = state.auth;
    if (access_token) {
      try {
        // refresh the access token
        await dispatch('auth/refresh');
      } catch (e) {
        // catch any errors and automatically logout the user
        await dispatch('auth/logout');
      }
    }
  },
};

/* eslint-disable camelcase */

export const AUTH_MUTATIONS = {
  SET_PAYLOAD: 'SET_PAYLOAD',
  SET_USER: 'SET_USER',
  LOGOUT: 'LOGOUT',
};

export const state = () => ({
  access_token: null, // JWT access token
  user: {},
});

export const mutations = {
  // store new or updated token fields in the state
  [AUTH_MUTATIONS.SET_PAYLOAD](state, { access_token }) {
    state.access_token = access_token;
  },

  // clear our the state, essentially logging out the user
  [AUTH_MUTATIONS.LOGOUT](state) {
    state.access_token = null;
    window.location.replace('/');
  },

  // clear our the state, essentially logging out the user
  [AUTH_MUTATIONS.SET_USER](state, user) {
    state.user = user;
  },
};

export const actions = {
  // logout the user
  async logout({ commit }) {
    commit(AUTH_MUTATIONS.LOGOUT);
  },

  async getUser({ commit }) {
    const response = await this.$axios.get('/auth/user');
    commit(AUTH_MUTATIONS.SET_USER, response.data.data);
  },
};

export const getters = {
  // determine if the user is authenticated based on the presence of the access token
  isAuthenticated: (state) => state?.access_token && state?.access_token !== '',
  user: (state) => state?.user,
};

import axios from 'axios';

const landerConfig = require('~/lander.config.json');

export default (context, inject) => {
  function getLanderUrl() {
    const base = process.env.LANDER_BASE_URL || '';
    if (!base || !landerConfig) return '';
    const { unit, type, land } = landerConfig;
    const sep = base.includes('?') ? '&' : '?';
    return `${base}${sep}r=land/index&unit=${encodeURIComponent(unit)}&type=${encodeURIComponent(type)}&land=${encodeURIComponent(land)}&ignore-thanksall=1`;
  }

  const typesValid = {
    email(value) {
      return /^([a-z0-9_-]+\.)*[a-z0-9_-]+@[a-z0-9_-]+(\.[a-z0-9_-]+)*\.[a-z]{2,6}$/.test(value);
    },
  };

  function valid(formData) {
    for (let i = 0; i < formData.length; i += 1) {
      if (!('value' in formData[i])) return false;
      if (formData[i].value === '') return false;
      if ('type' in formData[i]) {
        if (!(formData[i].type in typesValid)) return false;
        if (!typesValid[formData[i].type](formData[i].value)) return false;
      }
    }
    return true;
  }

  function send(formData) {
    return new Promise((resolve, reject) => {
      const url = getLanderUrl();
      if (!url) {
        resolve({ data: { skipped: true, reason: 'LANDER_BASE_URL is not set' } });
        return;
      }

      const data = new FormData();
      const formDataKeys = Object.keys(formData);
      for (let i = 0; i < formDataKeys.length; i += 1) {
        data.append(formDataKeys[i], formData[formDataKeys[i]]);
      }
      data.append('personalDataAgree', 'on');
      data.append('mergelead', `id_${Math.random().toString(36).substr(2, 9)}`);
      if (typeof document !== 'undefined') {
        data.append('url_location', document.location.href);
        data.append('entry_point', document.location.host);
      }

      axios({
        method: 'post',
        url,
        data,
        headers: { 'Content-Type': 'application/x-www-form-urlencoded', Accept: '*/*' },
      })
        .then((response) => {
          resolve(response);
        })
        .catch((error) => {
          reject(error);
        });
    });
  }

  const validator = { send, valid };
  inject('validator', validator);
};

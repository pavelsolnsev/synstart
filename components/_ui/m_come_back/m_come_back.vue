<template>
  <section class="m-come-back">
    <div class="m-come-back__head">
      <div class="m-come-back__title-wrap" @click="goBack">
        <h2 class="m-come-back__link-back a-font_h3 si-chevron-left">Назад</h2>
      </div>
    </div>
  </section>
</template>

<script>
import './m_come_back.scss';

export default {
  name: 'm-come-back',

  props: ['refs'],
  data: () => ({
    title: 'Информационные технологии ',
    videoLink: 'https://www.youtube.com/embed/-jTtrnoYUnY',
    path: { name: 'account', params: { formName: 'formQuiz', closePopup: false } },
  }),
  methods: {
    goBack() {
      window.history.back();
    },
  },
};
</script>

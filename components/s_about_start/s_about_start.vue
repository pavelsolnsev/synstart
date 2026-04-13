<template>
  <section class="s-about-start">
    <h2 class="s-about-start__title a-font_h1">
      <b>{{ title }}</b>
    </h2>
    <div class="s-about-start__col">
      <div class="s-about-start__txt-block">
        <p
          v-for="description in descriptions"
          :key="description.index"
          class="s-about-start__txt"
          v-html="description.description"
        ></p>
      </div>
      <a-button
        bgColor="accent"
        label="Начни свою карьеру"
        @click="$store.getters['auth/isAuthenticated'] ? goToAccount() : scrollToBlock('s-main-banner-quiz--bottom')"
      />
    </div>
  </section>
</template>

<script>
import { AButton } from '@cwespb/synergyui';
import './s_about_start.scss';

export default {
  name: 's_about_start',

  props: ['refs'],
  components: {
    AButton,
  },
  data: () => ({
    title: 'О проекте',
    descriptions: [
      {
        description: 'Любимая профессия&nbsp;&mdash; залог успешной карьеры!',
      },
      {
        description:
          // eslint-disable-next-line max-len
          '<b>Профориентация (демо)</b>&nbsp;&mdash; учебный фронтенд: платформа помогает с&nbsp;выбором профессии в&nbsp;интерактивном формате.',
      },
      {
        description:
          // eslint-disable-next-line max-len
          'Умный алгоритм платформы предложит пройти комплекс онлайн-диагностик интересов и&nbsp;навыков, сформирует твой уникальный цифровой профиль и&nbsp;подберет самые подходящие профессии.',
      },
      {
        description:
          // eslint-disable-next-line max-len
          'Кроме этого мы&nbsp;расскажем тебе про перспективные и&nbsp;востребованные направления и&nbsp;поможем прокачать навыки в&nbsp;онлайн-интенсивах.',
      },
    ],
  }),
  methods: {
    scrollToBlock(targetClass) {
      const sections = this.refs ? this.refs : [];
      sections.forEach((item) => {
        if (item.$el.classList && item.$el.classList.contains(targetClass)) {
          item.$el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      });
      this.$emit('isMobileBtnClick');
    },
    goToAccount() {
      this.$router.push('/account');
    },
  },
};
</script>

<template>
  <section class="s-account-tests-result">
    <h2 class="s-account-tests-result__title" v-if="!hideTitle">{{ title }}</h2>
    <div class="s-account-tests-result__content">
      <h6 class="s-account-tests-result__subtitle">{{ subtitle }}</h6>
      <p class="s-account-tests-result__description">{{ description }}</p>

      <a-button
        class="s-account-tests-result__btn s-account-tests-result__btn--width"
        size="large"
        bgColor="accent"
        :label="btnLabel"
        @click="onBtnClick(btnTarget)"
      />
    </div>
  </section>
</template>

<script>
import { AButton } from '@cwespb/synergyui';
import './s_account_tests_result.scss';

export default {
  name: 's_account_tests_result',
  props: {
    hideTitle: Boolean,
    btnLabel: {
      type: String,
      default: 'Далее',
    },
    btnTarget: {
      type: String,
      default: 'SAccountTestsScale',
    },
  },
  components: {
    AButton,
  },
  data: () => ({
    title: 'Ты справился!',

    subtitle:
      // eslint-disable-next-line max-len
      'Ясность нашей позиции очевидна: курс на социально-ориентированный национальный проект представляет собой интересный эксперимент проверки стандартных подходов',
    description:
      // eslint-disable-next-line max-len
      'Предварительные выводы неутешительны: сложившаяся структура организации способствует повышению качества форм воздействия. Банальные, но неопровержимые выводы, а также активно развивающиеся страны третьего мира будут смешаны с не уникальными данными.',
  }),
  methods: {
    onBtnClick(key) {
      this.$emit('bannerBtnClick', key);
    },
  },
};
</script>

<template>
  <section class="s-scheme">
    <div class="l-default">
      <div class="s-scheme__wrapper">
        <div class="s-scheme__texts">
          <p v-for="(text, id) in texts" :key="id" class="a-font_xxl">{{ text }}</p>
        </div>
        <div class="s-scheme__img">
          <img src="~/assets/images/scheme.svg" alt="" />
        </div>
      </div>
    </div>
  </section>
</template>

<script>
import './s_scheme.scss';

export default {
  name: 's-scheme',
  components: {},
  data() {
    return {
      texts: [
        // eslint-disable-next-line max-len
        'Умный алгоритм платформы предложит пройти онлайн-диагностики на разные навыки, сформирует твой уникальный цифровой профиль и подберет подходящие именно для тебя профессии.',
        'Мы верим, у каждого есть талант. Главное — его увидеть и использовать при выборе любимого дела!',
      ],
      img: '',
    };
  },
};
</script>

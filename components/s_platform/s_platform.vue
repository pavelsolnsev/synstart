<template>
  <section class="s-platform s-l-default s-v-padding">
    <div class="ldefault">
      <h2 class="s-platform__title a-font_h1" v-html="title"></h2>
      <div class="s-platform__box">
        <ATrigger
          v-for="item in items"
          :key="item.id"
          type="icon"
          :title="item.text"
          :icon="require(`~/assets/images/${item.icon}`)"
          :bgColor="item.bgcolor"
        />
      </div>
    </div>
  </section>
</template>

<script>
import { ATrigger } from '@cwespb/synergyui';
import './s_platform.scss';

export default {
  name: 's-platform',
  components: {
    ATrigger,
  },
  data() {
    return {
      title: 'Сделай осознанный выбор',
      items: [
        {
          id: 1,
          text: 'Пройди тесты и узнай свои сильные стороны',
          bgcolor: 'purple',
          icon: 'trigger_1.png',
        },
        {
          id: 2,
          text: 'Узнай о профессиях, где ты можешь применить таланты',
          bgcolor: 'red',
          icon: 'trigger_2.png',
        },
        {
          id: 3,
          text: 'Прокачай навыки и будь готов к карьере!',
          bgcolor: 'gold',
          icon: 'trigger_3.png',
        },
      ],
    };
  },
};
</script>

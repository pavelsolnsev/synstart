<template>
  <section class="s-industry-about">
    <MComeBack />
    <div class="s-industry-about__head" :style="`background: ${industry.nameColor}`">
      <h2 class="s-industry-about__h2 a-font_h3 s-padding">{{ industry.name }}</h2>
      <div class="s-industry-about__head-bg">
        <img :src="`${industry.nameIcon}`" alt="image" />
      </div>
    </div>
    <div class="s-industry-about__box s-padding" v-html="industry.description" />
  </section>
</template>

<script>
import './s_industry_about.scss';

export default {
  name: 's_account_industry_about',

  data() {
    return {};
  },

  props: {
    industry: {
      type: Object,
      default() {
        return {};
      },
    },
  },
};
</script>

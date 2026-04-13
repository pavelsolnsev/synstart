<template>
  <section class="s-industry-directions s-padding" v-if="directions.length">
    <h2 class="s-industry-video__title a-font_h3" v-html="title"></h2>
    <div class="s-industry-directions__box">
      <template v-for="direction in directions">
        <AListElement :key="direction.id" type="icon" :label="direction.name" />
      </template>
    </div>
  </section>
</template>

<script>
import './s_industry_directions.scss';
import { AListElement } from '@cwespb/synergyui';

export default {
  name: 's-industry-video',

  components: {
    AListElement,
  },
  data: () => ({
    title: 'Перспективные направления',
  }),
  props: {
    directions: {
      type: Array,
      default() {
        return [];
      },
    },
  },
};
</script>

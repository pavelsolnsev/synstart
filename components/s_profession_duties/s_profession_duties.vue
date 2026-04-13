<template>
  <section class="s-profession-duties" v-if="duties.length">
    <h2 class="s-profession-duties__title">Чем занимается специалист</h2>
    <div class="s-profession-duties__cards">
      <div class="s-profession-duties__card" v-for="(duty, i) in duties" :key="duty.id">
        <AFactoid type="image" :image="`/images/duties/${i + 1}.svg`" :title="duty.name" />
      </div>
    </div>
  </section>
</template>

<script>
import { AFactoid } from '@cwespb/synergyui';
import './s_profession_duties.scss';

export default {
  name: 's_profession_duties',

  components: {
    AFactoid,
  },

  data() {
    return {};
  },

  props: {
    profession: {
      type: Object,
      default() {
        return {};
      },
    },
  },

  computed: {
    duties() {
      if (this.profession?.duties?.data?.length) {
        return this.profession?.duties?.data;
      }
      return [];
    },
  },
};
</script>

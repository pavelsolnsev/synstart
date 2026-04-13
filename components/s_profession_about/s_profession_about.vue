<template>
  <section class="s-profession-about">
    <MComeBack />
    <div class="s-profession-about__top">
      <h2 v-html="profession.name"></h2>
      <p v-html="profession.description"></p>
    </div>
    <!-- <template v-if="$auth.loggedIn && $route.path === '/profession' && isProfessionObserver">
      <div :class="['s-industry__scores', { active: isScores }]" @click="showScoresHandler">
        <h2 class="s-industry__scores-title">Твои сильные стороны</h2>
        <div class="s-industry__scores-list">
          <AFactoid type="number-horizontal" number="96" title="Креативность" />
          <AFactoid type="number-horizontal" number="90" title="Цифровые навыки" />
          <AFactoid type="number-horizontal" number="86" title="Ответственность" />
        </div>
      </div>
      <div class="s-industry__scores-minimize" @click="showScoresHandler">
        <i :class="`si-chevron-${isScores ? 'down' : 'up'}`"></i>
      </div>
    </template> -->
  </section>
</template>

<script>
/* import { AFactoid } from '@cwespb/synergyui'; */
import './s_profession_about.scss';

export default {
  name: 's_profession_about',
  data: () => ({
    isProfessionObserver: false,
    isScores: true,
  }),

  /* components: { AFactoid }, */

  props: {
    profession: {
      type: Object,
      default() {
        return {};
      },
    },
  },

  methods: {
    onProfessionElementObserved(entries) {
      entries.forEach(({ isIntersecting }) => {
        if (!isIntersecting) {
          this.isProfessionObserver = false;
          return;
        }
        this.isProfessionObserver = true;
      });
    },

    setObserver() {
      this.professionObserver = new IntersectionObserver(this.onProfessionElementObserved);
      const professionTarget = document.querySelector('#professionIntersection');
      if (professionTarget) {
        this.professionObserver.observe(professionTarget);
      }
    },

    showScoresHandler() {
      this.isScores = !this.isScores;
    },
  },

  mounted() {
    this.setObserver();
  },
};
</script>

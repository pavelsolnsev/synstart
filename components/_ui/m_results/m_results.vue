<template>
  <div class="m-results" :class="{ decoration: !rate }">
    <template v-if="rate">
      <h2 class="m-results__title m-results__title-rate a-start-font-h2">Как тебе тест?</h2>
      <div class="m-results__content m-results__content-rate">
        <div class="m-results__rates" v-for="rate in rateImages" :key="rate.id" @click="selectedRate(rate.rate)">
          <img
            class="m-results__rate"
            :class="{ active: currentRate === rate.rate }"
            :src="rate.img"
            :alt="rate.rate"
          />
        </div>
      </div>
      <div class="m-results__bottom m-results__bottom-rate">
        <AButton class="a-button-start-xl" bgColor="accent" label="Далее" @click="onNextClickHandler" />
      </div>
    </template>
    <template v-else>
      <h2 class="m-results__title a-start-font-h2">Результат</h2>
      <div class="m-results__content">
        <h2 class="m-results__scores">{{ results.score }} {{ scoreWord(results.score) }}</h2>
        <p class="m-results__desc a-font_h4">
          {{ results.level.description }}
        </p>
      </div>
      <div class="m-results__bottom">
        <AButton class="a-button-start-xl" bgColor="ghost-primary" label="К списку тестов" @click="toTestList" />
        <a class="a-button__aside" :href="paramsLink" target="_blank">
          <AButton
            class="a-button-start-xl"
            bgColor="ghost-primary"
            addIcon="fonts-icon"
            iconPosition="right"
            label="Поделиться"
          />
        </a>
      </div>
    </template>
  </div>
</template>

<script>
import './m_results.scss';
import { AButton } from '@cwespb/synergyui';

export default {
  name: 'MResults',

  components: {
    AButton,
  },

  props: {
    results: {
      type: Object,
      default() {
        return {};
      },
    },
    testPassed: Boolean,
  },

  data() {
    return {
      rate: false,
      currentRate: null,
      rateImages: [
        { id: 1, img: 'uploads/tests/rate/rate_1.png', rate: 1 },
        { id: 2, img: 'uploads/tests/rate/rate_2.png', rate: 2 },
        { id: 3, img: 'uploads/tests/rate/rate_3.png', rate: 3 },
        { id: 4, img: 'uploads/tests/rate/rate_4.png', rate: 4 },
        { id: 5, img: 'uploads/tests/rate/rate_5.png', rate: 5 },
      ],
      params: {},
      link: 'http://vkontakte.ru/share.php',
      words: ['балл', 'балла', 'баллов'],
    };
  },

  methods: {
    selectedRate(rate) {
      this.currentRate = rate;
    },
    onNextClickHandler() {
      this.rate = false;
    },
    scoreWord(score) {
      const value = Math.abs(score) % 100;
      const num = value % 10;

      if (value > 10 && value < 20) return this.words[2];
      if (num > 1 && num < 5) return this.words[1];
      if (num === 1) return this.words[0];

      return this.words[2];
    },
    toTestList() {
      this.$emit('toTestList', this.testPassed);
    },
    trimText(text, length, end = '...') {
      let index = text.indexOf(' ', length);
      if (index === -1) index = length;
      return text.slice(0, index) + end;
    },
  },
  computed: {
    answerForVK() {
      const fromConfig = (this.$config && this.$config.SHARE_BASE_URL) || '';
      const origin = fromConfig
        || (typeof window !== 'undefined' ? window.location.origin : '')
        || 'https://example.com';
      const desc = (this.results && this.results.level && this.results.level.description) || '';
      return {
        url: origin,
        title: this.trimText(desc, 120),
        image: `${origin}/images/uploads/brand-logo.svg`,
        noparse: true,
      };
    },
    paramsLink() {
      let params = '';
      const paramsList = Object.keys(this.answerForVK);
      paramsList.forEach((key, i) => {
        const isLastItem = paramsList.length - 1 !== i ? '&' : '';
        params += `${key}=${this.answerForVK[key]}${isLastItem}`;
      });
      return `${this.link}?${params}`;
    },
  },
};
</script>

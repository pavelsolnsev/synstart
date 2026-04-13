<template>
  <div @click="onCardClick" :class="[`a-test-card`, type ? `a-test-card--${type}` : '', visible ? '_active' : '_hide']">
    <div class="a-test-card__box">
      <div class="a-test-card__title">{{ title }}</div>

      <div class="a-test-card__bottom">
        <div class="a-test-card__time">
          <div class="a-test-card__time-title">Время прохождения</div>
          <div class="a-test-card__time-duration">{{ duration }}</div>
        </div>
        <div v-if="type === 'disabled'" class="a-test-card__bottom-title">{{ hoverText }}</div>
        <img v-if="getIconFromState" :src="`icons/${getIconFromState}.svg`" alt="icon" />
      </div>
    </div>
  </div>
</template>

<script>
import './a_test_card.scss';

export default {
  name: 'a-popup-start',
  props: {
    title: {
      type: String,
    },
    duration: {
      type: String,
    },
    type: {
      type: String,
      default: 'default',
    },
    hoverText: {
      type: String,
    },
    testId: {
      type: Number,
    },
    visible: {
      type: Boolean,
    },
  },
  data() {
    return {
      isonClass: 'si-check',
    };
  },
  methods: {
    onCardClick() {
      this.$emit('testCardClickHandler', this.testId);
    },
  },
  computed: {
    getIconFromState() {
      if (this.type === 'passed') {
        return 'green-check';
      }
      if (this.type === 'disabled') {
        return 'lock';
      }
      return '';
    },
  },
};
</script>

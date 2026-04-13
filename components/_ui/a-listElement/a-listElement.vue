<template>
  <div class="a-listElement__wrapper" :class="{ 'a-listElement__media': this.type === 'icon' }" v-if="label">
    <span v-if="type === 'numbered'" :class="numberClasses">{{ number }}</span>
    <i v-if="type === 'dotted'" class="a-listElement__dotIcon"></i>
    <i v-if="type === 'icon'" class="si-check a-listElement__icon"></i>
    <div v-if="type === 'img'" class="a-listElement__img">
      <img :src="img" alt="" />
    </div>
    <p :class="textClasses">
      {{ label }}
    </p>
  </div>
</template>

<script>
import './a-listElement.scss';

export default {
  name: 'A-listElement',

  props: {
    label: {
      type: String,
      required: true,
    },

    type: {
      type: String,
      required: false,
      default: 'numbered',
    },

    number: {
      type: Number,
      required: false,
      default: 1,
    },

    img: {
      type: String,
    },
  },

  computed: {
    textClasses() {
      return {
        'a-listElement__label': true,
        'a-font_xl': this.type !== 'icon',
        'a-font_l': this.type === 'icon',
        'a-font_xxl': this.type === 'img',
      };
    },

    numberClasses() {
      return {
        'a-listElement__number': true,
        'a-font_l-m': this.type === 'numbered',
      };
    },
  },
};
</script>

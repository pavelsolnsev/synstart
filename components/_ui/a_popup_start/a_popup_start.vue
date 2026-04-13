<template>
  <div class="a-popup-start" v-if="visible" :data-type="type">
    <div class="a-popup-start__backdrop" @click="closePopup"></div>
    <div class="a-popup-start__container">
      <div class="a-popup-start__close">
        <i class="a-popup-start__i si-close" @click="closePopup"></i>
      </div>
      <slot v-if="type !== 'iframe'"></slot>
      <div class="a-popup-start__iframe" v-else>
        <iframe
          :src="link"
          frameborder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowfullscreen
        ></iframe>
      </div>
    </div>
  </div>
</template>

<script>
import './a_popup_start.scss';

export default {
  name: 'a-popup-start',
  props: {
    visible: Boolean,
    type: {
      type: String,
      validator: (value) => ['iframe'].indexOf(value) !== -1,
    },
    link: {
      type: String,
      default: '#',
    },
  },
  mounted() {
    this.$nextTick(() => {
      const vh = window.innerHeight * 0.01;
      document.documentElement.style.setProperty('--vh', `${vh}px`);
      window.addEventListener('resize', () => {
        document.documentElement.style.setProperty('--vh', `${vh}px`);
      });
    });
  },
  methods: {
    closePopup() {
      this.$emit('close', false);
    },
  },
};
</script>

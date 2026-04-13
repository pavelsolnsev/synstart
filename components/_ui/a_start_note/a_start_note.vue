<template>
  <div class="a-start-note" v-if="isVisible">
    <img class="a-start-note__img a-start-note__img--lamp" src="images/lamp.png" alt="lamp" />
    <p class="a-start-note__text a-font_s" v-html="text"></p>
    <img
      class="a-start-note__img a-start-note__img--close"
      src="images/close-icon-beige.svg"
      alt="close"
      @click="closeNote"
    />
  </div>
</template>

<script>
import './a_start_note.scss';

export default {
  name: 'a-popup-start',
  props: ['text'],
  data() {
    return {
      isVisible: true,
    };
  },
  methods: {
    closeNote() {
      this.$emit('closeNote');
      this.isVisible = false;
    },
  },
};
</script>

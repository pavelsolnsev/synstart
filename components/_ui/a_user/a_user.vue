<template>
  <div class="a-user" @click="handleClick">
    <div v-if="image" class="a-user__avatar">
      <div class="a-user__avatar-box">
        <img class="a-user__avatar-img" :src="image" :alt="altName ? altName : name" />
      </div>
    </div>
    <div v-if="name" class="a-user__name a-font_xl">{{ name }}</div>
    <slot></slot>
  </div>
</template>
<script>
import './a_user.scss';

export default {
  props: {
    name: String,
    image: String,
    altName: String,
  },
  methods: {
    handleClick(event) {
      this.$emit('onAvatarClick', event);
    },
  },
};
</script>

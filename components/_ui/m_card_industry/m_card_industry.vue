<template>
  <div class="m-card-industry">
    <div class="m-card-industry__info">
      <div class="m-card-industry__title a-font_m">
        {{ title }}
      </div>
    </div>
    <div class="m-card-industry__icon" :style="`background-color: ${bgColor}; border: rem(1) solid ${bgColor}`">
      <img :src="iconClasses" alt="icon" />
    </div>
  </div>
</template>

<script>
import './m_card_industry.scss';

export default {
  props: {
    title: {
      type: String,
    },
    iconClasses: {
      type: String,
    },
    bgColor: {
      type: String,
    },
  },
};
</script>

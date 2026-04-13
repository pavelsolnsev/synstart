<template>
  <div class="m-card-direction">
    <div class="m-card-direction__info">
      <div class="m-card-direction__top">
        <h3 class="m-card-direction__title" v-html="title"></h3>
        <div class="m-card-direction__icon" :style="`background-color: ${bgColor}; border: rem(1) solid ${bgColor}`">
          <img :src="iconClasses" alt="icon" />
        </div>
      </div>
      <div class="m-card-direction__description" v-html="description"></div>
      <div class="m-card-direction__btn">Подробнее</div>
    </div>
  </div>
</template>

<script>
import './m_card_direction.scss';

export default {
  props: {
    title: {
      type: String,
    },
    description: {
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

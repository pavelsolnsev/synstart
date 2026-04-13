<template>
  <!--  eslint-disable-next-line max-len -->
  <div
    class="s-account-tests-list__point"
    :class="[active ? '' : '_disabled', compleated ? '_passed' : '']"
    @click="onPointClick"
  >
    <p class="s-account-tests-list__point-title">{{ title }}</p>
    <p class="s-account-tests-list__point-description">{{ description }}</p>
    <!-- <div class="s-account-tests-list__point-bottom">
      <p class="s-account-tests-list__point-time">Время прохождения</p>
      <p class="s-account-tests-list__point-count">{{ time }} минут</p>
    </div> -->
  </div>
</template>

<script>
import './s_account_tests_list_point.scss';

export default {
  name: 's-account-tests-list-point',

  data: () => ({}),
  props: {
    title: {
      type: String,
    },
    description: {
      type: String,
    },
    time: {
      type: Number,
    },
    active: {
      type: Boolean,
    },
    compleated: {
      type: Boolean,
    },
    pointId: {
      type: Number,
    },
  },
  methods: {
    onPointClick() {
      this.$emit('onPointClickHandler', this.pointId);
    },
  },
  computed: {},
  watch: {},
  mounted() {},
};
</script>

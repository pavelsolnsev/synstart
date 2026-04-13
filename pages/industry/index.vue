<template>
  <div class="s-industries__wrapper">
    <SHeader :refs="this.$children" />
    <SIndustries />
    <SFooter :refs="this.$children" />
  </div>
</template>

<script>
export default {
  data() {
    return {};
  },
  head() {
    return {
      bodyAttrs: {
        class: 'bg-gray-total',
      },
    };
  },
  computed: {},
  mounted() {},
  methods: {},
};
</script>

<style scoped lang="scss">
@import '@/assets/styles/tools/mixins';
</style>

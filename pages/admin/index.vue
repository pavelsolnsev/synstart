<template>
  <div class="l-default">
    <SHeader :refs="this.$children" />
    <SAdmin />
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
        class: 'bg-gray',
      },
    };
  },
  methods: {},
  mounted() {},
};
</script>

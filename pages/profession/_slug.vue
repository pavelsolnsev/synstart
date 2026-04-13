<template>
  <div class="l-default">
    <SHeader :refs="this.$children" />
    <SProfessionAbout :profession="profession" />
    <SProfessionDuties :profession="profession" />
    <SIndustryVideo :profession="profession" />
    <SProfessionDetails :profession="profession" />
    <section class="s-profession__row">
      <SProfessionHobbies :profession="profession" />
      <SProfessionScale :profession="profession" />
    </section>
    <SFooter :refs="this.$children" />
  </div>
</template>

<script>
import professionDetail from '~/api/professionDetail';

export default {
  data() {
    return {
      profession: {},
    };
  },
  head() {
    return {
      bodyAttrs: {
        class: 'bg-gray',
      },
    };
  },
  async mounted() {
    /* this.industry = await getDirectoryIndustrial(this.$route.params.slug);
    this.directions = this.industry.directions.data; */
    const professionSlug = this.$route.params.slug;
    this.profession = await professionDetail(professionSlug);
  },
};
</script>
<style scoped lang="scss">
.l-default {
  @media screen and (max-width: 991px) {
    --layout-h-padding: 0;
  }
}
.s-header {
  @media screen and (max-width: 991px) {
    padding-right: rem(1.875);
    padding-left: rem(1.875);
  }
  @media screen and (max-width: 767px) {
    padding-right: 0;
    padding-left: 0;
  }
}

.s-profession {
  &__row {
    display: flex;
    justify-content: space-between;
    @media all and (max-width: 991px) {
      flex-direction: column-reverse;
    }
    @media all and (max-width: 767px) {
      margin-bottom: rem(8);
    }
  }
}
</style>

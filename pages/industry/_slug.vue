<template>
  <div class="l-default">
    <SHeader :refs="this.$children" />
    <!-- <SIndustryReturn /> -->
    <SIndustryAbout :industry="industry" />
    <SAccountProfessions
      title="Кем можно стать?"
      :typeFlow="false"
      description=""
      btnOpenText="Все профессии индустрии"
      btnCloseText="Показать 3 профессии"
      :professions="professions"
      :industry="industry"
    />
    <SIndustryVideo :industry="industry" />
    <SIndustryDirections :directions="directions" />
    <SFooter :refs="this.$children" />
  </div>
</template>

<script>
import getDirectoryIndustrial from '~/api/directoryIndustrial';
import getProfessions from '~/api/professions';

export default {
  data() {
    return {
      industry: {},
      directions: [],
      professions: [],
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
    this.industry = await getDirectoryIndustrial(this.$route.params.slug);
    this.directions = this.industry.directions.data;
    this.professions = await getProfessions(this.$route.params.slug);
  },
};
</script>
<style scoped lang="scss">
@import '@/assets/styles/tools/mixins';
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
</style>

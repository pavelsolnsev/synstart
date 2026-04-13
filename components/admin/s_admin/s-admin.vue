<template>
  <section class="s-admin">
    <SAdminTabs class="s-admin__tabs" :tabs="tabs" @toggleComponent="componentName = $event" />
    <component
      :industries="industries"
      @showMessage="showMessage"
      @updateIndustries="updateIndustriesList"
      :is="componentName"
    ></component>
    <SAdminMessage :message="message" @closePopup="message.visible = false" />
  </section>
</template>

<script>
import './s-admin.scss';
import getIndustriesList from '~/api/admin/industriesList';

export default {
  name: 'SAdmin',

  props: {},

  data() {
    return {
      componentName: 'SAdminIndustries',
      tabs: [
        { label: 'Индустрии', component: 'SAdminIndustries' },
        { label: 'Профессии', component: 'SAdminProfessions' },
        { label: 'Экспорт данных', component: 'SAdminExport' },
        { label: 'Партнеры', component: 'SAdminPartners' },
      ],
      message: {
        visible: false,
        title: '',
      },
      industries: [],
    };
  },

  computed: {},

  watch: {},

  methods: {
    showMessage(message) {
      this.message = message;
    },
    async updateIndustriesList(include) {
      const resp = await getIndustriesList(include);
      this.industries = resp.data;
    },
  },

  async mounted() {
    const resp = await getIndustriesList('directions,professions');
    this.industries = resp.data;
  },
};
</script>

<template>
  <section class="s-admin-tabs">
    <div class="s-admin-tabs__row" v-if="tabs.length">
      <div class="s-admin-tabs__tabs">
        <AButton
          v-for="(tab, i) in tabs"
          :key="i"
          :label="tab.label"
          bgColor="ghost-primary"
          size="large"
          @click="componentName = tab.component"
          :class="{ active: componentName === tab.component }"
        />
      </div>
      <slot></slot>
    </div>
  </section>
</template>

<script>
import './s_admin_tabs.scss';
import { AButton } from '@cwespb/synergyui';
/* import AButton from '@/components/_ui/a_button/a_button'; */

export default {
  name: 'SAdminHead',
  props: {
    tabs: {
      type: Array,
      default: () => [],
    },
  },
  components: {
    AButton,
  },
  data() {
    return {
      componentName: 'table',
    };
  },
  watch: {
    componentName() {
      this.$emit('toggleComponent', this.componentName);
    },
  },
  mounted() {
    if (this.tabs.length) {
      this.componentName = this.tabs[0].component;
    }
  },
};
</script>

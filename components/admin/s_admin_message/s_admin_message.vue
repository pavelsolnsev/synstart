<template>
  <section class="s-admin-message">
    <a-popup :visible="message.visible" @close="closePopup" closeBtn="close-sm-black.svg">
      <div class="s-admin-message__title" v-if="message.title" v-html="message.title"></div>
      <div class="s-admin-message__subtitle" v-if="message.subtitle" v-html="message.subtitle"></div>
    </a-popup>
  </section>
</template>

<script>
import { APopup } from '@cwespb/synergyui';
import './s_admin_message.scss';

export default {
  name: 'SAdminMessage',
  components: {
    APopup,
  },
  props: {
    message: Object,
  },

  methods: {
    closePopup() {
      this.$emit('closePopup');
    },
  },
};
</script>

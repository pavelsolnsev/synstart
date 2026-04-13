<template>
  <footer class="s-footer-start">
    <s-footer-start
      :socialsTitle="socialsTitle"
      :applicationsTitle="applicationsTitle"
      :linkLogo="logoURL"
      :socials="socials"
      :applications="applications"
      :terms="terms"
      :policy="policy"
    >
      <template v-slot:nav>
        <MenuHorizontal :refs="refs" />
      </template>
    </s-footer-start>
  </footer>
</template>

<script>
import SFooterStart from '~/components/_ui/s_footer_start/s_footer_start';
import MenuHorizontal from '../menu_horizontal/menu_horizontal';
import './s_footer.scss';

export default {
  name: 'Footer',

  props: ['refs'],
  components: {
    SFooterStart,
    MenuHorizontal,
  },

  data() {
    return {
      popupPrivacy: false,
      socialsTitle: 'Мы в соцсетях',
      applicationsTitle: 'Приёмная комиссия в твоем телефоне',
      socials: [
        { href: 'https://vk.com/', icon: 'si-social-vk' },
        { href: 'https://t.me/', icon: 'si-telegram' },
      ],
      logoURL: '/images/a-logo-start.svg',
      policy: {
        href: '',
        text: 'Политика конфиденциальности',
      },
      terms: {
        href: 'https://example.com/privacy',
        text: '',
      },
      applications: [
        /* {
          href: '#',
          image: '/images/appstore-grey.svg',
          alt: 'Apple Store',
        },
        {
          href: '#',
          image: '/images/google-grey.svg',
          alt: 'Google Play',
        }, */
      ],
    };
  },
  mounted() {
    this.policy.href = `convention/?redirect_url=${window.location.href}`;
  },
};
</script>

<template>
  <header class="s-header" ref="header" id="header">
    <div class="shadow" v-if="isOpen" @click="toggleIsOpenField"></div>
    <div class="l-default">
      <div class="s-header__box">
        <nuxt-link
          :to="$route.name === 'account' || $route.name === '/' ? '/' : '/account'"
          class="s-header__logo"
          v-on:click.native="scrollToMain"
        >
          <img src="/images/a-logo-start.svg" alt="logo" />
        </nuxt-link>
        <div class="s-header__links" :class="{ active: isOpen, autorize: $store.getters['auth/isAuthenticated'] }">
          <template v-if="this.$route.name === 'index'">
            <a
              v-for="item in links"
              :key="item.id"
              href="#"
              class="s-header__link a-font_xl"
              v-html="item.text"
              @click.prevent="
                scrollToBlock(item.tagetClass);
                isOpen = false;
              "
            ></a>
          </template>
          <template v-if="$store.getters['auth/isAuthenticated']">
            <div class="s-header__user-admin" v-if="currentUser.role === 'admin'">
              <nuxt-link to="/">
                <AButton class="mr-20" bgColor="ghost-primary" size="medium" label="На сайт" />
              </nuxt-link>
              <nuxt-link to="/admin">
                <AButton class="mr-20" bgColor="ghost-primary" size="medium" label="Панель администратора" />
              </nuxt-link>
            </div>
            <div class="s-header__user-wrap" @click.stop="toggleToolTip">
              <a-user
                class="s-header__user"
                :type="'standart'"
                :image="currentUser.avatar ? currentUser.avatar : user.avatar"
              ></a-user>
              <div :class="['s-header__tooltip', { active: toolTipFlag }]">
                <nuxt-link class="s-header__lk" :to="isMainPage ? '/account' : '/'">
                  <AButton
                    class="s-header__btn-home"
                    bgColor="ghost-primary"
                    size="medium"
                    :label="isMainPage ? 'ЛК' : 'На главную'"
                  />
                </nuxt-link>

                <AButton
                  class="s-header__btn-logout"
                  bgColor="ghost-primary"
                  size="medium"
                  label="Выйти"
                  @click="logout"
                />
              </div>
            </div>
          </template>
          <template v-else>
            <AButton
              class="s-header__btn-login"
              bgColor="ghost-primary"
              size="medium"
              label="Войти"
              @click="callOpenedPopup"
            />
          </template>
        </div>
        <AButton
          v-if="isMobile"
          class="s-header__burger"
          :bgColor="changeBurgerBg"
          onlyIcon="square"
          :iconType="changeButtonIcon"
          @click="toggleIsOpenField"
        />
      </div>
    </div>
    <AButton
      v-if="!$store.getters['auth/isAuthenticated'] && isMobile && $route.path === '/' && isShow"
      class="s-header__btn-fixed"
      bgColor="accent"
      label="Пройти тест"
      @click="
        isMobileBtnClick();
        scrollToBlock('s-main-banner-quiz--main');
        isOpen = false;
      "
    />
  </header>
</template>

<script>
import { AButton } from '@cwespb/synergyui';
import AUser from '~/components/_ui/a_user/a_user';

import './s_header.scss';

export default {
  name: 's-header',
  props: ['refs', 'fixedBtnShow'],

  data() {
    return {
      isOpen: null,
      isMobile: null,
      isScrolled: null,
      scrollTop: null,
      links: [
        { id: 1, text: 'О проекте', tagetClass: 's-whom' },
        { id: 2, text: 'Партнеры', tagetClass: 's-partners' },
      ],
      windowWidth: null,
      mobileBreakPoint: 768,
      user: {
        avatar: '/images/placeimg_110_110_people1.svg',
      },
      isShow: false,
      professionObserver: null,
      toolTipFlag: null,
    };
  },

  components: {
    AButton,
    AUser,
  },

  computed: {
    changeButtonBg() {
      if (this.isMobile) return 'ghost-primary';
      return this.isScrolled ? 'accent' : 'ghost-primary';
    },
    changeButtonIcon() {
      return this.isOpen ? 'si-close' : 'si-menu';
    },
    changeBurgerBg() {
      return this.isOpen ? 'ghost-primary' : 'accent';
    },
    isMainPage() {
      return this.$route.name === 'index';
    },
    currentUser() {
      return this.$store.state.auth.user;
    },
  },

  watch: {
    isOpen() {
      const htmlWrapper = document.querySelector('html');
      htmlWrapper.style.overflowY = this.isOpen ? 'hidden' : 'visible';
    },
    windowWidth() {
      this.isMobile = this.windowWidth < this.mobileBreakPoint;
    },
    fixedBtnShow() {
      this.isShow = this.fixedBtnShow;
    },
  },

  methods: {
    scrollToMain() {
      if (this.$route.name === 'index') {
        this.scrollToBlock('s-main-banner-quiz--main');
      }
    },
    handleResize() {
      this.windowWidth = window.innerWidth;
    },
    handleScroll() {
      this.isScrolled = window.scrollY > 0;
      this.showFixedBtnOnScroll();
    },
    showFixedBtnOnScroll() {
      // window.scrollY > 200 ? (this.isShow = true) : (this.isShow = false)
      if (window.scrollY > 200) {
        this.isShow = true;
      } else {
        this.isShow = false;
      }
    },
    calculateBodyPadding() {
      this.scrollTop = window.scrollY;
      const body = document.querySelector('body');
      const header = this.$refs.header ? this.$refs.header : null;
      if (header) body.style.paddingTop = `${header.offsetHeight}px`;
    },
    toggleIsOpenField() {
      this.isOpen = !this.isOpen;
    },
    scrollToBlock(targetClass) {
      const sections = this.refs ? this.refs : [];
      sections.forEach((item) => {
        if (item.$el.classList && item.$el.classList.contains(targetClass)) {
          item.$el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      });
    },
    callOpenedPopup() {
      this.$emit('openPopup');
    },

    logout() {
      /* this.$auth.logout('laravelJWT'); */
      this.$store.dispatch('auth/logout');
      localStorage.removeItem('dataQuiz');
      localStorage.removeItem('firstQuiz');
      this.$router.push('/');
    },

    isMobileBtnClick() {
      this.isShow = false;
      this.$emit('isMobileBtnClick');
    },

    toggleToolTip() {
      this.toolTipFlag = !this.toolTipFlag;
      if (this.toolTipFlag) {
        this.$nextTick(() => {
          document.addEventListener('click', this.hideToolTip);
        });
      }
    },

    hideToolTip() {
      this.toolTipFlag = false;
      document.removeEventListener('click', this.hideToolTip);
    },
  },

  beforeDestroy() {
    window.removeEventListener('scroll', this.handleScroll);
    window.removeEventListener('resize', () => {
      this.handleResize();
      this.calculateBodyPadding();
    });
  },

  mounted() {
    this.$store.dispatch('auth/getUser');

    this.windowWidth = window.innerWidth;
    window.addEventListener('scroll', this.handleScroll);
    window.addEventListener('resize', () => {
      this.handleResize();
      this.calculateBodyPadding();
    });
    this.$nextTick(() => this.calculateBodyPadding());
  },
};
</script>

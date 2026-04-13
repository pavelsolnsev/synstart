<template>
  <section class="s-admin-table">
    <swiper class="s-admin-table__slider" :options="swiperOption" v-if="users.length">
      <swiper-slide class="s-admin-table__slide">
        <div class="s-admin-table__head">
          <!-- <div>ID</div>
          <div>Дата/Время</div> -->
          <div>Имя</div>
          <!-- <div>Фамилия</div> -->
          <div>Телефон</div>
          <div>Почта</div>
          <div>Дата рождения</div>
          <div>Регион</div>
          <div>Город</div>
          <div>Школа</div>
          <div>Профиль класса</div>
        </div>
        <div class="s-admin-table__row" v-for="user in users" :key="user.id">
          <!-- <div>{{ user.id }}</div>
          <div>{{ user.created_at }}</div> -->
          <div>{{ user.name }}</div>
          <!-- <div>{{ user.surname }}</div> -->
          <div>{{ user.phone }}</div>
          <div>{{ user.email }}</div>
          <div>{{ user.birthday }}</div>
          <div>{{ user.area }}</div>
          <div>{{ user.city }}</div>
          <div>{{ user.school }}</div>
          <div>{{ user.specialty }}</div>
        </div>
      </swiper-slide>
      <div class="swiper-scrollbar" slot="scrollbar"></div>
    </swiper>
    <div class="s-admin-table__nav" v-if="users.length">
      <button class="s-admin-table__nav-link" @click.stop="userPrevPage" v-html="'&lt;'"></button>
      <button class="s-admin-table__nav-link" @click.stop="userNextPage" v-html="'&gt;'"></button>
    </div>
  </section>
</template>

<script>
import './s_admin_table.scss';

export default {
  name: 'SAdminTable',
  props: {
    users: {
      type: Array,
      default: () => [],
    },
  },
  components: {},
  data() {
    return {
      swiperOption: {
        slidesPerView: 'auto',
        freeMode: true,
        speed: 500,
        scrollbar: {
          el: '.swiper-scrollbar',
          draggable: true,
          dragSize: 270,
          snapOnRelease: false,
        },
      },
    };
  },
  methods: {
    userNextPage() {
      this.$emit('userNextPage');
    },
    userPrevPage() {
      this.$emit('userPrevPage');
    },
  },
  mounted() {},
};
</script>

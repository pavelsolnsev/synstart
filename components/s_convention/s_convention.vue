<template>
  <section class="convention">
    <div class="convention__container container">
      <div class="convention__title">Политика конфиденциальности (демо)</div>
      <p class="convention__p">
        Это демонстрационная страница для портфолио. Текст не относится к реальной организации, не является офертой
        и&nbsp;не имеет юридической силы. Персональные данные в&nbsp;продакшене обрабатывались бы согласно отдельному
        документу у&nbsp;владельца сервиса.
      </p>
      <p class="convention__p">
        В&nbsp;этой сборке не&nbsp;следует вводить реальные персональные данные: укажите вымышленные контакты
        или используйте изолированное окружение.
      </p>

      <div class="convention__footer">
        <div class="convention__footer-text">
          Закрывая окно, вы возвращаетесь к&nbsp;демо-приложению.
        </div>
        <AButton @click="clickHandler" class="convention__button" label="ОК" size="xlarge" bgColor="primary" />
      </div>
    </div>
  </section>
</template>

<script>
/* eslint-disable max-len */
import './s_convention.scss';
import { AButton } from '@cwespb/synergyui';

export default {
  name: 'SConvention',

  data() {
    return {};
  },
  components: {
    AButton,
  },
  methods: {
    clickHandler() {
      window.location.replace(this.$route.query.redirect_url || '/');
    },
  },
};
</script>

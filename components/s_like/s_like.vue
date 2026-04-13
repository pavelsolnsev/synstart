<template>
  <section class="s-like">
    <div class="s-like__wrapper">
      <div class="s-like__wrapper-imgs">
        <div class="s-like__wrapper-img">
          <img src="~/assets/images/s-like/figure-1.png" alt="" />
        </div>
        <div class="s-like__wrapper-img">
          <img src="~/assets/images/s-like/figure-2.png" alt="" />
        </div>
      </div>
      <div class="l-default">
        <div class="s-like__text">
          <p v-for="(text, id) in texts" :key="id" class="a-font_xxl">{{ text }}</p>
        </div>
      </div>
    </div>
    <div class="s-like__img">
      <img src="~/assets/images/s-like/phone.png" alt="" />
    </div>
  </section>
</template>

<script>
import './s_like.scss';

export default {
  name: 's-like',
  components: {},
  data() {
    return {
      texts: [
        // eslint-disable-next-line max-len
        'Нравится все и сразу? Или, наоборот, любая работа кажется скучной? Во время учебы в школе не так просто найти себя и выбрать любимое дело на всю жизнь.',
        'Присоединяйся и мы расскажем,  с чего начинается осознанный выбор профессии.',
      ],
    };
  },
};
</script>

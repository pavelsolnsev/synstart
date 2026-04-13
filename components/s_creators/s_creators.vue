<template>
  <section class="s-creators">
    <div class="s-creators__content">
      <h2 class="s-creators__title s-title">Создатели <br />платформы</h2>
      <p class="s-creators__description">
        Демо-версия подготовлена как пример интерфейса; перечень партнёров и логотипы носят иллюстративный характер:
      </p>
      <div class="s-creators__box">
        <div class="s-creators__item" v-for="item in items" :key="item.id">
          <img
            :src="require(`~/assets/images/creators/logo/${item.pic}.png`)"
            class="s-creators__item-image s-creators__item-image-01"
            :alt="item.title"
          />
          <img
            :src="require(`~/assets/images/creators/logo/${item.pic}-h.png`)"
            class="s-creators__item-image s-creators__item-image-02"
            :alt="item.title"
          />
        </div>
      </div>
    </div>
    <div class="s-creators__image">
      <div class="s-creators__image-box">
        <img class="s-creators__image-main" :src="require(`~/assets/images/creators/bg.png`)" alt="background-image" />
        <img
          class="s-creators__image-decoration s-creators__image-decoration-circle"
          :src="require(`~/assets/images/creators/decoration-01.svg`)"
          alt="decoration"
        />
        <img
          class="s-creators__image-decoration s-creators__image-decoration-oval"
          :src="require(`~/assets/images/creators/decoration-02.svg`)"
          alt="decoration"
        />
        <img
          class="s-creators__image-decoration s-creators__image-decoration-oval _01"
          :src="require(`~/assets/images/creators/decoration-02.svg`)"
          alt="decoration"
        />
        <img
          class="s-creators__image-decoration s-creators__image-decoration-oval _02"
          :src="require(`~/assets/images/creators/decoration-02.svg`)"
          alt="decoration"
        />
        <img
          class="s-creators__image-decoration s-creators__image-decoration-oval _03"
          :src="require(`~/assets/images/creators/decoration-02.svg`)"
          alt="decoration"
        />
        <img
          class="s-creators__image-decoration s-creators__image-decoration-oval _04"
          :src="require(`~/assets/images/creators/decoration-02.svg`)"
          alt="decoration"
        />
        <img
          class="s-creators__image-decoration s-creators__image-decoration-oval _05"
          :src="require(`~/assets/images/creators/decoration-02.svg`)"
          alt="decoration"
        />
      </div>
    </div>
  </section>
</template>

<script>
import './s_creators.scss';

export default {
  name: 's-creators',
  data() {
    return {
      items: [
        {
          id: 1,
          pic: 'synergy',
          title: 'icon',
        },
        {
          id: 2,
          pic: 'sk',
          title: 'icon',
        },
        {
          id: 3,
          pic: 'owl',
          title: 'icon',
        },
        {
          id: 4,
          pic: 'dom',
          title: 'icon',
        },
        {
          id: 5,
          pic: 'appk',
          title: 'icon',
        },
      ],
    };
  },
};
</script>

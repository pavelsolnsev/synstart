<template>
  <section class="s-whom">
    <h2 class="s-whom__title s-title">Кому мы можем помочь</h2>
    <div class="s-whom__box">
      <div class="s-whom__item" v-for="item in items" :key="item.id">
        <div class="s-whom__item-content">
          <p class="s-whom__item-title">{{ item.title }}</p>
          <p class="s-whom__item-text">{{ item.text }}</p>
        </div>
        <div class="s-whom__item-decoration">
          <img
            class="s-whom__item-decoration-01"
            :src="require(`~/assets/images/whom/${item.pic_01}.png`)"
            alt="icon"
          />
          <!-- eslint-disable-next-line max-len -->
          <img
            class="s-whom__item-decoration-02"
            :src="require(`~/assets/images/whom/${item.pic_01_01}.png`)"
            alt="icon"
          />
          <!-- eslint-disable-next-line max-len -->
          <img
            class="s-whom__item-decoration-03"
            :src="require(`~/assets/images/whom/${item.pic_01_02}.png`)"
            alt="icon"
          />
        </div>
      </div>
    </div>
  </section>
</template>

<script>
import './s_whom.scss';

export default {
  name: 's-whom',
  data() {
    return {
      items: [
        {
          id: 1,
          title: 'Школьнику',
          text: 'Поможем выявить сильные стороны, подберем самые подходящие профессии и расскажем, как они устроены',
          pic_01: 'pic-01',
          pic_01_01: 'pic-01-01',
          pic_01_02: 'pic-01-02',
        },
        {
          id: 2,
          title: 'Родителю',
          text: 'Поможем вашему ребенку реализовать свои способности через осознанный выбор образования и карьеры',
          pic_01: 'pic-02',
          pic_01_01: 'pic-02-01',
          pic_01_02: 'pic-02-02',
        },
        {
          id: 3,
          title: 'Школе',
          text: 'Бесплатно предоставим удобные инструменты для профориентационной работы с учениками',
          pic_01: 'pic-03',
          pic_01_01: 'pic-03-01',
          pic_01_02: 'pic-03-02',
        },
        {
          id: 4,
          title: 'Региону',
          text: 'Поможем организовать системную деятельность по профориентации на региональном уровне',
          pic_01: 'pic-04',
          pic_01_01: 'pic-04-01',
          pic_01_02: 'pic-04-02',
        },
      ],
    };
  },
};
</script>

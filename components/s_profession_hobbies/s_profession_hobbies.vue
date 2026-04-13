<template>
  <section class="s-profession-hobbies">
    <div class="s-profession-hobbies__header">
      <h2 class="s-profession-hobbies__title">{{ title }}</h2>
    </div>
    <div class="s-profession-hobbies__cards">
      <template v-for="(hobbie, i) in inclinations">
        <div v-if="hobbie.name" class="s-profession-hobbies__card" :key="hobbie.id">
          <AFactoid type="image" :image="`/images/${i + 4}.svg`" :title="hobbie.name" />
        </div>
      </template>
    </div>
  </section>
</template>

<script>
import { AFactoid } from '@cwespb/synergyui';
import './s_profession_hobbies.scss';

export default {
  name: 's_profession_hobbies',

  components: {
    AFactoid,
  },

  data() {
    return {
      title: 'Эта профессия для тебя, если',
      factoidImages: [
        { id: 1, image: 'images/4.svg' },
        { id: 2, image: 'images/5.svg' },
        { id: 3, image: 'images/6.svg' },
        { id: 4, image: 'images/7.svg' },
        { id: 5, image: 'images/8.svg' },
      ],
    };
  },

  props: {
    profession: {
      type: Object,
      default() {
        return {};
      },
    },
  },

  computed: {
    inclinations() {
      return this.profession?.inclinations?.data;
    },
  },

  methods: {
    selectImage(id) {
      const image = this.factoidImages?.filter((item) => item.id === id);
      return image[0]?.image;
    },
  },
};
</script>

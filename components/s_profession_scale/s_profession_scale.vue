<template>
  <section class="s-profession-scale">
    <div class="s-profession-scale__header">
      <h2 class="s-profession-scale__title">{{ title }}</h2>
    </div>
    <div id="professionIntersection"></div>
    <ul class="s-profession-scale__scale-list">
      <li
        :class="['s-profession-scale__scale-item', { colored: scale.advise }]"
        v-for="scale in professionSkills"
        :key="scale.skill_id"
      >
        <div class="s-profession-scale__scale-wrapper">
          <div class="s-profession-scale__scale-label">{{ getSkillName(scale.skill_id) }}</div>
          <AProgressbar class="s-profession-scale__scale-bar" :percent="scale.score" />
        </div>
        <div class="s-profession-scale__scale-num">{{ scale.score }}</div>
      </li>
    </ul>
  </section>
</template>

<script>
import { AProgressbar } from '@cwespb/synergyui';
import './s_profession_scale.scss';

export default {
  name: 's_profession_scale',
  components: {
    AProgressbar,
  },
  data: () => ({
    title: 'Тебе пригодятся',
    scaleList: [
      { id: 1, name: 'Логическое мышление' },
      { id: 2, name: 'Пространственные способности' },
      { id: 3, name: 'Стрессоустойчивость' },
      { id: 4, name: 'Управление вниманием' },
      { id: 5, name: 'Критическое мышление' },
      { id: 6, name: 'Коммуникативность' },
      { id: 7, name: 'Умение работать в команде' },
      { id: 8, name: 'Эмоциональный интеллект' },
      { id: 9, name: 'Ответственность' },
      { id: 10, name: 'Креативность' },
      { id: 11, name: 'Цифровые навыки' },
    ],
  }),

  props: {
    profession: {
      type: Object,
      default() {
        return {};
      },
    },
  },

  methods: {
    getSkillName(id) {
      return this.scaleList.find((skill) => skill.id === id).name;
    },
  },

  computed: {
    professionSkills() {
      if (this.profession?.professionSkills?.data?.length) {
        const skills = this.profession?.professionSkills?.data;
        const recommendList = skills?.filter((skill) => skill?.advise).sort((a, b) => b.score - a.score);
        const secondaryList = skills?.filter((skill) => !skill?.advise);
        return [...recommendList, ...secondaryList];
      }

      return [];
    },
  },
};
</script>

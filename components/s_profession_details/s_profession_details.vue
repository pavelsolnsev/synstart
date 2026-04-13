<template>
  <section class="s-profession-details" v-if="specialties.length || subjects.length">
    <div class="s-profession-details__cards">
      <div :class="['s-profession-details__card', { grow: isSubjectsEmpty }]" v-if="!isSpecialtiesEmpty">
        <h2 class="s-profession-details__card-title">Код специальности</h2>
        <template v-for="(speciality, i) in specialties">
          <span :key="i" class="s-profession-details__card--bold"
            ><span>{{ speciality.code }}</span></span
          >
        </template>
      </div>
      <div :class="['s-profession-details__card', { grow: isSpecialtiesEmpty }]" v-if="!isSubjectsEmpty">
        <h2 class="s-profession-details__card-title">Необходимые предметы</h2>
        <template v-for="(subject, i) in subjects">
          <span :key="i">{{ subject.name }}</span>
        </template>
      </div>
    </div>
  </section>
</template>

<script>
import './s_profession_details.scss';

export default {
  name: 's-profession-details',

  props: {
    profession: {
      type: Object,
      default() {
        return {};
      },
    },
  },

  computed: {
    specialties() {
      if (this.profession?.specializations?.data?.length) {
        return this.profession?.specializations?.data;
      }

      return [];
    },
    subjects() {
      if (this.profession?.subjects?.data?.length) {
        return this.profession?.subjects?.data;
      }
      return [];
    },
    isSpecialtiesEmpty() {
      return !this.profession?.specializations?.data?.some((item) => item.code);
    },
    isSubjectsEmpty() {
      return !this.profession?.subjects?.data?.some((item) => item.name);
    },
  },
};
</script>

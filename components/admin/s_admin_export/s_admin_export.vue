<template>
  <section class="s-admin-export">
    <div class="s-admin-export__row">
      <ADate class="s-admin-export__input" v-model="params.created_after" />
      <div class="s-admin-export__period">
        <ADate class="s-admin-export__input" :class="searchPeriod ? '' : 'disabled'" v-model="params.created_before" />
        <div class="s-admin-export__nav">
          <div
            class="s-admin-export__nav-checkbox"
            :class="searchPeriod ? 'active' : ''"
            @click="filterPeriodToggle"
          ></div>
        </div>
      </div>
      <AInput class="s-admin-export__input" placeholder="Почта" v-model="params.email" />
      <MFilter
        class="s-admin-export__input"
        @select-region="selectPlaceClickHandler"
        :selectedRegion="selectedRegion"
        fieldName="region"
        placeholder="Регион"
      />
      <MFilter
        class="s-admin-export__input quarter"
        @select-region="selectCityClickHandler"
        :selectedRegion="selectedCity"
        fieldName="city"
        placeholder="Город"
      />
      <MFilter
        class="s-admin-export__input quarter"
        @select-region="selectSchoolClickHandler"
        :selectedRegion="selectedSchool"
        :listItems="schoolsList"
        placeholder="Школа"
      />
      <!-- <AInput class="s-admin-export__input" placeholder="Регион" v-model="params.area" />
      <AInput class="s-admin-export__input quarter" placeholder="Город" v-model="params.city" /> -->
      <!-- <AInput class="s-admin-export__input quarter" placeholder="Школа" v-model="params.school" /> -->
      <AInput class="s-admin-export__input quarter" placeholder="Класс" v-model="params.grade" />
      <AButton
        v-if="toggleDownloadBtn"
        class="s-admin-export__button"
        bgColor="accent"
        size="medium"
        label="скачать файл"
        @click="downloadFile"
      />
      <AButton
        v-else
        class="s-admin-export__button"
        bgColor="accent"
        size="medium"
        label="Экспорт таблицы в csv"
        @click="exportExcelFile"
      />
    </div>
    <SAdminTable :users="usersList" @userNextPage="userNextPage" @userPrevPage="userPrevPage" />
  </section>
</template>

<script>
import './s_admin_export.scss';
import { AButton } from '@cwespb/synergyui';
import MFilter from '~/components/_ui/m_filter/m_filter';
import exportUsers from '~/api/admin/exportUsers';
import downloadExcelFile from '~/assets/js/downloadExcelFile';
import getSchools from '~/api/admin/getSchools';
import exportPreview from '~/api/admin/exportPreview';
import debounce from '~/assets/js/debounce';

export default {
  name: 'SAdminHead',
  props: {},
  components: {
    AButton,
    MFilter,
  },
  data() {
    return {
      params: {
        created_at: '',
        created_after: '',
        created_before: '',
        area: '',
        city: '',
        school: '',
        grade: '',
        phone: '',
        email: '',
      },
      currentPage: 1,
      perPage: 50,
      searchPeriod: false,
      selectedRegion: {
        region: '',
      },
      selectedCity: {},
      selectedSchool: {},
      schoolsList: [],
      usersList: [],
      toggleDownloadBtn: false,
    };
  },
  methods: {
    async exportExcelFile() {
      try {
        if (this.params.created_before >= this.params.created_after || this.params.created_before === '') {
          const resp = await exportUsers(this.params);
          const downloadBtn = document.querySelector('.download__link');
          if (downloadBtn) {
            downloadBtn.remove();
            downloadExcelFile(resp.export, 'users');
            this.toggleDownloadBtn = true;
          } else {
            downloadExcelFile(resp.export, 'users');
            this.toggleDownloadBtn = true;
          }
        } else {
          const title = 'Ошибка даты выгрузки';
          this.$emit('showMessage', { visible: true, title });
        }
      } catch (err) {
        const error = err.response.data.errors;
        let title = 'Что-то пошло не так...';
        if (error && error['filter.email']) {
          [title] = error['filter.email'];
        }
        this.$emit('showMessage', { visible: true, title });
      }
    },
    selectPlaceClickHandler(place) {
      this.$set(this, 'selectedRegion', place);
      this.$set(this.params, 'area', place.region);
    },
    selectCityClickHandler(place) {
      this.$set(this, 'selectedCity', place);
      this.$set(this.params, 'city', place.city);
    },
    selectSchoolClickHandler(place) {
      this.$set(this, 'selectedSchool', place);
      this.$set(this.params, 'school', place.value);
    },
    updateUsersList: debounce(async function () {
      const isFilledParams = Object.values(this.params).some((parameter) => parameter);
      if (isFilledParams) {
        if (this.params.created_after !== '') {
          const response = await exportPreview(this.params, this.perPage, this.currentPage);
          this.usersList = response.data;
        } else {
          this.usersList = [];
        }
      } else {
        this.usersList = [];
      }
    }, 700),
    filterPeriodToggle() {
      this.searchPeriod = !this.searchPeriod;
      this.params.created_before = '';
    },
    async userNextPage() {
      const response = await exportPreview(this.params, this.perPage, (this.currentPage += 1));
      this.usersList = response.data;
    },
    async userPrevPage() {
      if (this.currentPage > 1) {
        const response = await exportPreview(this.params, this.perPage, (this.currentPage -= 1));
        this.usersList = response.data;
      }
    },
    downloadFile() {
      const downloadBtn = document.querySelector('.download__link');
      if (downloadBtn) {
        downloadBtn.click();
        downloadBtn.remove();
        this.toggleDownloadBtn = false;
      }
    },
  },
  watch: {
    params: {
      deep: true,
      handler() {
        this.updateUsersList();
      },
    },
  },
  async mounted() {
    const list = await getSchools();
    this.schoolsList = list.schools.map((school) => ({ value: school }));
  },
};
</script>

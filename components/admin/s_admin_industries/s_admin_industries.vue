<script>
/* eslint-disable camelcase */
</script>
<template>
  <section class="s-admin-partner">
    <div class="s-admin-industries__row">
      <div class="s-admin-industries__info">
        <div class="s-admin-industries__box">
          <h3 class="s-admin-industries__box-title a-start-font-md-s mb-24">Основная информация</h3>
          <div class="s-admin-industries__group">
            <div class="s-admin-industries__box-text">Название</div>
            <AInput v-model="industry.name" placeholder="Что за индустрия?" />
          </div>
          <div class="s-admin-industries__group">
            <div class="s-admin-industries__box-text">Описание индустрии</div>
            <VueEditor
              v-model="industry.description"
              class="s-admin-industries__editor"
              placeholder="Не более 400 символов"
            />
          </div>
          <div class="s-admin-industries__group">
            <div class="s-admin-industries__box-text">Видеоролик</div>
            <AInput v-model="industry.video_url" placeholder="Ссылка на youtube" />
          </div>
          <div class="s-admin-professions__group">
            <div class="s-admin-professions__box-text">Изображение вместо видеоролика</div>
            <APreview
              class="s-admin-professions__preview"
              :imageList="videoImages"
              :triggerReset="resetVideoImage"
              folderType="industries"
              @getPreviewImages="industry.videoImage = $event[0]"
            />
          </div>
        </div>

        <div class="s-admin-industries__box">
          <h3 class="s-admin-industries__box-title a-start-font-md-s">Перспективные направления</h3>
          <div class="s-admin-industries__box-text mb-24">Укажите от 3 до 6 направлений. Не более 70 символов</div>
          <div class="s-admin-industries__box-container">
            <AInput
              class="s-admin-industries__textarea"
              v-for="(item, i) in industry.directions"
              :key="i"
              :placeholder="`Направление ${i + 1}`"
              v-model="item.name"
              type="textarea"
            />
          </div>
        </div>

        <div class="s-admin-industries__box">
          <h3 class="s-admin-industries__box-title a-start-font-md-s mb-24">Дополнительная информация</h3>
          <div class="s-admin-industries__box-container">
            <div class="s-admin-industries__group s-admin-industries__group--half">
              <div class="s-admin-industries__box-text">Выберите цвет</div>
              <input type="color" v-model="industry.nameColor" />
            </div>
            <div class="s-admin-industries__group s-admin-industries__group--half">
              <div class="s-admin-industries__box-text">Изображение для индустрии</div>
              <APreview :imageList="images" :triggerReset="resetImage" @getPreviewImages="industry.image = $event[0]" />
            </div>
          </div>
        </div>

        <div class="s-admin-industries__box">
          <div class="s-admin-industries__box-container">
            <AButton
              :disabled="submitDisabled"
              @click="chooseMethod"
              class="s-admin-industries__submit"
              bgColor="accent"
              label="Сохранить"
            />
          </div>
        </div>
      </div>
      <div class="s-admin-industries__box s-admin-industries__box--list" ref="list">
        <h3 class="s-admin-industries__box-title a-start-font-md-s mb-24">Уже добавлены:</h3>
        <div class="s-admin-industries__box-items">
          <div class="s-admin-industries__item" v-for="industry in industriesList" :key="industry.id">
            <div class="s-admin-industries__item-text" v-html="industry.name"></div>
            <img
              @click="updateIndustry(industry)"
              class="s-admin-industries__item-icon"
              src="icons/admin/pen.svg"
              alt="icon"
            />

            <img
              v-if="industry.published"
              class="s-admin-industries__item-icon"
              @click="togglePublishedIndustry(industry.id)"
              src="icons/admin/eye.svg"
              alt="icon"
            />
            <img
              v-else
              class="s-admin-industries__item-icon"
              @click="togglePublishedIndustry(industry.id)"
              src="icons/admin/eye-close.svg"
              alt="icon"
            />

            <img
              class="s-admin-industries__item-icon"
              @click="
                removableIndustryId = industry.id;
                popupConfirm = true;
              "
              src="icons/admin/delete.svg"
              alt="icon"
            />
            <a class="s-admin-industries__item-link" :href="`/industry/${industry.slug}`" target="_blank">
              <img class="s-admin-industries__item-icon" src="icons/admin/preview.svg" alt="icon" />
            </a>
          </div>
        </div>
        <AButton
          @click="
            resetIndustry();
            scrollToTopWindow();
          "
          class="s-admin-industries__create"
          bgColor="primary"
          label="Создать новую"
        />
      </div>
    </div>
    <MPopupConfirm
      :popupVisible="popupConfirm"
      @closePopup="
        popupConfirm = $event;
        resetRemovableIndustry();
      "
      @yes="
        deleteIndustry(removableIndustryId);
        popupConfirm = false;
      "
      title="Вы действительно хотите удалить данную страницу?"
    />
  </section>
</template>

<script>
import './s_admin_industries.scss';
import { AButton } from '@cwespb/synergyui';
import setStoreIndustry from '~/api/admin/setStoreIndustries';
import updateIndustry from '~/api/admin/updateIndustry';
import deleteIndustry from '~/api/admin/deleteIndustry';
import togglePublishedIndustry from '~/api/admin/togglePublishedIndustry';
/* import getImage from '~/api/admin/getImage'; */

export default {
  name: 'SAdminHead',
  components: { AButton },
  props: {
    industries: {
      type: Array,
      default: () => [],
    },
  },
  data() {
    return {
      listPosition: 0,
      resetImage: false,
      resetVideoImage: false,
      popupConfirm: false,
      removableIndustryId: null,
      industriesList: [],
      industry: {
        name: '',
        image: '',
        description: '',
        nameColor: '#FFFFFF',
        video_url: '',
        videoImage: '',
        directions: [{ name: '' }, { name: '' }, { name: '' }, { name: '' }, { name: '' }, { name: '' }],
      },
      images: [],
      videoImages: [],
    };
  },
  methods: {
    handleScroll() {
      const { list } = this.$refs;
      const headerHeight = document.getElementById('header').offsetHeight;
      if (window.scrollY + headerHeight > this.listPosition) {
        list.style.top = `${window.scrollY + headerHeight - this.listPosition}px`;
      } else {
        list.style.top = '0px';
      }
    },
    async saveIndustry() {
      this.industry.directions = this.industry.directions.filter((direction) => direction.name);
      try {
        const resp = await setStoreIndustry(this.industry);
        this.industriesList = resp.data;
        this.resetImage = !this.resetImage;
        this.resetVideoImage = !this.resetVideoImage;
        this.updateIndustriesList();
        this.resetIndustry();
        this.$emit('showMessage', { visible: true, title: 'Индустрия добавлена.' });
      } catch (err) {
        this.$emit('showMessage', { visible: true, title: 'Индустрия не добавлена.' });
      }
    },
    async updateIndustry(industry) {
      const directions = [{ name: '' }, { name: '' }, { name: '' }, { name: '' }, { name: '' }, { name: '' }];
      industry.directions.data.forEach((direction, i) => (directions[i].name = direction.name));

      const imagePath = industry?.nameIcon?.slice(industry.nameIcon.indexOf('uploads'));
      const videoImagePath = industry?.videoImageURL?.slice(industry.videoImageURL.indexOf('uploads'));

      this.images = [imagePath || ''];
      this.videoImages = [videoImagePath || ''];
      this.industry = {
        id: industry.id,
        name: industry.name,
        image: imagePath || '',
        video_image: videoImagePath || '',
        description: industry.description,
        nameColor: industry.nameColor,
        video_url: industry.videoUrl,
        directions,
      };
    },
    async saveUpdateIndustry(industry) {
      try {
        const resp = await updateIndustry(industry);
        this.updateIndustriesList();
        /* this.resetIndustry(); */
        this.$emit('showMessage', { visible: true, title: 'Индустрия обновлена.' });
      } catch (err) {
        this.$emit('showMessage', { visible: true, title: 'Индустрия не обновлена.' });
      }
    },
    async deleteIndustry(id) {
      try {
        const resp = await deleteIndustry(id);
        this.updateIndustriesList();
        this.industriesList = this.industriesList.filter((industry) => industry.id !== id);
        this.$emit('showMessage', { visible: true, title: 'Индустрия удалена.' });
      } catch (err) {
        this.$emit('showMessage', { visible: true, title: 'Индустрия не удалена.' });
      }
    },
    async togglePublishedIndustry(id) {
      try {
        const resp = await togglePublishedIndustry(id);
        const currentIndustry = this.industriesList.find((item) => item.id === id);
        currentIndustry.published = resp.data === 'enabled';
      } catch (err) {
        this.$emit('showMessage', { visible: true, title: 'Публикация не отключена' });
      }
    },
    async updateIndustriesList() {
      this.$emit('updateIndustries', 'directions,professions');
    },
    chooseMethod() {
      if (this.industry.id) {
        this.saveUpdateIndustry(this.industry);
      } else {
        this.saveIndustry();
      }
    },
    resetIndustry() {
      this.industry = {
        name: '',
        image: '',
        description: '',
        nameColor: '#FFFFFF',
        video_url: '',
        directions: [{ name: '' }, { name: '' }, { name: '' }, { name: '' }, { name: '' }, { name: '' }],
      };
      this.images = [];
      this.videoImages = [];
    },
    resetRemovableIndustry() {
      this.removableIndustryId = null;
    },
    scrollToTopWindow() {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
  },
  watch: {
    industries() {
      this.industriesList = this.industries;
    },
  },
  computed: {
    submitDisabled() {
      const { name, description /* , video_url, directions */ } = this.industry;
      /* const isFilledDirections = directions.length && directions.some((direction) => direction.name); */
      // eslint-disable-next-line camelcase
      return !(name && description) /*  && video_url && isFilledDirections */;
    },
  },
  destroyed() {
    /* window.removeEventListener('scroll', this.handleScroll); */
  },
  mounted() {
    this.$nextTick(() => {
      this.industriesList = this.industries;
      /* window.addEventListener('scroll', this.handleScroll); */
      /* this.listPosition = this.$refs.list.offsetTop; */
    });
  },
};
</script>

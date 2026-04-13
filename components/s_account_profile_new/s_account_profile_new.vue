<template>
  <div class="s-account-profile-new">
    <APopupStart class="s-account-profile-new__popup" :visible="updateImagePopup" @close="updateImagePopup = false">
      <div class="s-account-profile-new__popup-title">
        <h3 class="a-font_h3">Редактировать фото</h3>
        <i class="si-close" @click="updateImagePopup = false"></i>
      </div>
      <div class="s-account-profile-new__popup-wrapper">
        <div class="s-account-profile-new__popup-row">
          <div class="s-account-profile-new__popup-left">
            <div class="s-account-profile-new__popup-image a-user__avatar">
              <img id="currentUserImage" :src="currentUser.avatar" alt="" />
            </div>
          </div>
          <div class="s-account-profile-new__popup-right">
            <h3 class="s-account-profile-new__popup-right-title a-font_xl">Загрузите изображение:</h3>
            <input
              type="file"
              ref="file"
              accept="image/png, image/jpeg, image/gif"
              :style="`display: none`"
              @change="selectedImageHandler"
            />
            <AButton
              class="a-font_xl"
              iconPosition="left"
              iconType="si-clip"
              bgColor="ghost-primary"
              label="Загрузить"
              @click="$refs.file.click()"
            />
            <span class="s-account-profile-new__popup-right-desc a-font_m"
              >Поддерживаемые форматы: PNG, GIF, JPG, до 5 Мбайт</span
            >
          </div>
        </div>
        <div class="s-account-profile-new__popup-row">
          <AButton class="save a-font_xl" bgColor="custom" label="Сохранить" @click="saveNewImageHandler" />
        </div>
      </div>
    </APopupStart>
    <div class="s-account-profile-new__top">
      <h2 v-if="isEmpty" class="s-account-profile-new__title a-font_h6">Профиль</h2>
      <div v-else class="s-account-profile-new__user">
        <AUser :type="'standart'" :name="fullUserName" :image="currentUser.avatar" />
      </div>
      <AButton
        v-if="!isEdit"
        class="a-font_xl"
        :bgColor="isEmpty ? 'custom' : 'ghost-primary'"
        :label="isEmpty ? 'Заполнить' : 'Изменить'"
        iconPosition="left"
        :iconType="isEdit ? 'si-chevron-up' : 'si-chevron-down'"
        @click="editUserProfile"
      />
      <div v-if="isEdit" class="s-account-profile-new__open" @click="isEdit = !isEdit">
        <i class="si-close"></i>
      </div>
    </div>
    <div class="s-account-profile-new__edit" v-if="isEdit">
      <div class="s-account-profile-new__row">
        <div class="s-account-profile-new__image">
          <div class="s-account-profile-new__image-wrapper a-user__avatar">
            <img id="userImage" :src="currentUser.avatar" alt="" />
          </div>
          <img src="images/image.svg" alt="" class="s-account-profile-new__image-icon" @click="showUpdateImagePopup" />
        </div>
        <div class="s-account-profile-new__inputs">
          <div class="s-account-profile-new__input">
            <label class="s-account-profile-new__label">Дата рождения</label>
            <ADate v-model="birthday" />
          </div>
          <div class="s-account-profile-new__input">
            <label class="s-account-profile-new__label">Город</label>
            <MFilter
              :key="keyCity"
              @select-region="selectCityClickHandler"
              :selectedRegion="selectedCity"
              fieldName="city"
            />
          </div>
          <div class="s-account-profile-new__input">
            <label class="s-account-profile-new__label">Регион</label>
            <MFilter
              :key="keyRegion"
              @select-region="selectPlaceClickHandler"
              :selectedRegion="selectedRegion"
              fieldName="region"
              placeholder="Регион"
            />
          </div>
          <div class="s-account-profile-new__input">
            <label class="s-account-profile-new__label">Школа / Колледж</label>
            <AInput placeholder="Название или номер" v-model="selectedSchool" />
          </div>
          <div class="s-account-profile-new__input">
            <label class="s-account-profile-new__label">Класс / Курс</label>
            <AInput placeholder="Класс или курс" v-model="selectedClass" />
          </div>
          <div class="s-account-profile-new__input">
            <label class="s-account-profile-new__label">Уклон / Специальность</label>
            <ASelect
              :options="specialty"
              :placeholder="currentSpeciality ? currentSpeciality : `${specialty.length}`"
              @change="changeSpecialityHandler"
            />
          </div>
        </div>
      </div>
      <div class="s-account-profile-new__row s-account-profile-new__row--button">
        <AButton
          class="a-font_xl"
          bgColor="custom"
          label="Сохранить"
          @click="updateUserHandler"
          :disabled="!isDataChangedRegion || !isDataChangedCity"
        />
      </div>
    </div>
  </div>
</template>

<script>
import { AButton } from '@cwespb/synergyui';
import AInput from '~/components/_ui/a_input/a_input';
import ASelect from '~/components/_ui/a-select/A-select';
import AUser from '~/components/_ui/a_user/a_user';
import ADate from '~/components/_ui/a_date/a_date';
import MFilter from '~/components/_ui/m_filter/m_filter';
import APopupStart from '~/components/_ui/a_popup_start/a_popup_start';
import getUserMe from '~/api/usersMe';
import updateUserProfile from '~/api/updateUserProfile';
import './s_account_profile_new.scss';

export default {
  name: 's_account_profile_new',

  components: {
    AButton,
    ASelect,
    AUser,
    AInput,
    ADate,
    APopupStart,
    MFilter,
  },

  props: {
    updateUserData: {
      type: Boolean,
    },
  },

  watch: {
    updateUserData: {
      handler() {
        if (this.updateUserData) {
          this.getUser();
        }
      },
      deep: true,
    },
  },

  data() {
    return {
      isEmpty: true,
      isEdit: false,
      keyCity: 0,
      keyRegion: 0,
      currentUser: {
        avatar: '/images/placeimg_110_110_people1.svg',
        name: this.$store.getters.user?.given_name,
        surname: this.$store.getters.user?.family_name,
      },
      user: {},
      userId: null,
      citys: [
        { value: '0', label: 'Москва' },
        { value: '1', label: 'Санкт-Петербург' },
      ],
      currentCity: null,
      regions: [
        { value: '0', label: 'Центральный федеральный округ' },
        { value: '1', label: 'Северо-Западный федеральный округ' },
      ],
      currentRegion: null,
      specialty: [
        { value: '0', label: 'Гуманитарный' },
        { value: '1', label: 'Информационно-технологический' },
        { value: '2', label: 'Лингвистический' },
        { value: '3', label: 'Социально-экономический' },
        { value: '4', label: 'Физико-математический' },
        { value: '5', label: 'Химико-биологический' },
        { value: '6', label: 'Художественно-эстетический' },
        { value: '7', label: 'Универсальный (общеобразовательный)' },
      ],
      currentSpeciality: null,
      selectedImage: null,
      selectedSchool: null,
      selectedClass: null,
      birthday: null,
      updateImagePopup: false,

      selectedRegion: {
        region: '',
      },
      selectedCity: {},
      isDataChangedRegion: false,
      isDataChangedCity: false,
    };
  },

  computed: {
    fullUserName() {
      const { name, surname } = this.$store.getters.user;
      return name && surname ? `${name} ${surname}` : '';
    },
  },

  methods: {
    selectCityClickHandler(place) {
      this.$set(this, 'selectedCity', place);
      this.$set(this, 'selectedRegion', place);
      this.isDataChangedCity = true;
      this.isDataChangedRegion = true;
      this.keyRegion += 1;

      if (!place.isCompleted) {
        this.isDataChangedCity = false;
      }
    },

    selectPlaceClickHandler(place) {
      this.$set(this, 'selectedCity', place);
      this.$set(this, 'selectedRegion', place);
      this.isDataChangedCity = true;
      this.isDataChangedRegion = true;
      this.keyCity += 1;

      if (!place.isCompleted) {
        this.isDataChangedRegion = false;
      }
    },

    editUserProfile() {
      this.isEdit = !this.isEdit;
    },

    showUpdateImagePopup() {
      this.updateImagePopup = !this.updateImagePopup;
    },

    selectedImageHandler(event) {
      const selectedImage = event.target.files[0];
      if (this.isImageFile(selectedImage) && this.checkFileSize(selectedImage)) {
        this.selectedImage = selectedImage;

        const reader = new FileReader();

        const imgTag = document.getElementById('currentUserImage');

        reader.onload = function onload(load) {
          imgTag.src = load.target.result;
        };

        reader.readAsDataURL(this.selectedImage);
      }
    },
    isImageFile(file) {
      if (file?.type?.match('image.*')) {
        return file?.type?.match('image.*');
      }

      this.$emit('showMessage', { visible: true, title: 'Неподдерживаемый типа файла' });
      return null;
    },
    checkFileSize(file) {
      if (file?.size < 5000000) {
        return true;
      }

      this.$emit('showMessage', { visible: true, title: 'Превышен допустимый размер файла 5мб' });
      return null;
    },

    async saveNewImageHandler() {
      const reader = new FileReader();

      const imgTag = document.getElementById('userImage');

      reader.onload = function onload(load) {
        imgTag.src = load.target.result;
      };

      if (this.selectedImage) reader.readAsDataURL(this.selectedImage);

      this.updateImagePopup = !this.updateImagePopup;
    },

    changeCityHandler(value) {
      this.currentCity = value;
    },

    changeRegionHandler(value) {
      this.currentRegion = value;
    },

    changeSpecialityHandler(value) {
      this.currentSpeciality = value;
    },

    async updateUserHandler() {
      const requestData = new FormData();

      if (this.birthday) {
        requestData.append('birthday', this.birthday);
      }

      if (Object.values(this.selectedCity).length) {
        requestData.append('city', this.selectedCity.city);
      }

      if (Object.values(this.selectedRegion).length) {
        requestData.append('area', this.selectedRegion.region);
      }

      if (this.currentSpeciality) {
        requestData.append('specialty', this.specialty.find((item) => item.value === this.currentSpeciality).label);
      }
      if (this.selectedSchool) {
        requestData.append('school', this.selectedSchool);
      }
      if (this.selectedClass) {
        requestData.append('grade', this.selectedClass);
      }
      if (this.selectedImage) {
        requestData.append('avatar', this.selectedImage);
      }
      requestData.append('_method', 'PATCH');

      this.isEdit = !this.isEdit;

      try {
        await updateUserProfile(requestData, this.userId);
        await this.getUser();
      } catch (err) {
        this.$emit('showMessage', { visible: true, title: 'Что-то пошло не так...' });
      }
    },

    async getUser() {
      this.user = await getUserMe();
      /* this.$store.commit('auth/SET_USER', this.user.data); */
      this.userId = this.user.data.id;

      if (this.user.data.birthday) {
        this.birthday = this.user.data.birthday;
      }
      if (this.user.data.city) {
        this.selectedCity.city = this.user.data.city;
        this.isDataChangedCity = true;
      }
      if (this.user.data.area) {
        this.selectedRegion.region = this.user.data.area;
        this.isDataChangedRegion = true;
      }
      if (this.user.data.area) {
        this.currentRegion = `${this.regions.find((item) => item.label === this.user.data.area)?.value}`;
      }
      if (this.user.data.specialty) {
        this.currentSpeciality = `${this.specialty.find((item) => item.label === this.user.data.specialty).value}`;
      }
      if (this.user.data.school) {
        this.selectedSchool = this.user.data.school;
      }
      if (this.user.data.grade) {
        this.selectedClass = this.user.data.grade;
      }
      if (this.user.data.avatar) {
        this.currentUser.avatar = this.user.data.avatar;
      }

      if (
        this.birthday
        && this.currentCity
        && this.currentRegion
        && this.currentSpeciality
        && this.selectedSchool
        && this.selectedClass
      ) {
        this.isEmpty = false;
      }
    },
  },

  mounted() {
    this.getUser();
  },
};
</script>

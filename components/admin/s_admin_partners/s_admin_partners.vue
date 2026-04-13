<script>
/* eslint-disable camelcase */
</script>
<template>
  <section class="s-admin-partners">
    <div class="s-admin-partners__row">
      <div class="s-admin-partners__info">
        <div class="s-admin-partners__box">
          <h3 class="s-admin-partners__box-title a-start-font-md-s mb-24">Партнеры</h3>
          <div class="s-admin-partners__group">
            <div class="s-admin-partners__box-text">Ссылка на партнера</div>
            <AInput v-model="partner.site" placeholder="Ссылка на партнера" />
          </div>
          <div class="s-admin-partners__box-container">
            <div class="s-admin-partners__group s-admin-partners__group--half">
              <div class="s-admin-partners__box-text">Изображение для партнеров</div>
              <APreview
                :imageList="images"
                :triggerReset="resetImage"
                @getPreviewImages="partner.logo_url = $event[0]"
              />
            </div>
          </div>
        </div>

        <div class="s-admin-partners__box">
          <div class="s-admin-partners__box-container">
            <AButton
              :disabled="!partner.logo_url"
              @click="selectMethod"
              class="s-admin-partners__submit"
              bgColor="accent"
              label="Сохранить"
            />
          </div>
        </div>
      </div>

      <div class="s-admin-partners__box s-admin-partners__box--list" ref="list">
        <h3 class="s-admin-partners__box-title a-start-font-md-s mb-24">Уже добавлены:</h3>
        <div class="s-admin-partners__box-items">
          <div class="s-admin-partners__item" v-for="partner in partnersList" :key="partner.id">
            <img class="s-admin-partners__item-pic" :src="`${baseURL}/${partner.logo_url}`" />
            <p class="s-admin-partners__item-text" v-html="partner.site" v-if="partner.site"></p>
            <img
              @click="updatePartner(partner)"
              class="s-admin-partners__item-icon"
              src="icons/admin/pen.svg"
              alt="icon"
            />
            <img
              v-if="Boolean(partner.published)"
              class="s-admin-partners__item-icon"
              @click="togglePublishedPartner(partner)"
              src="icons/admin/eye.svg"
              alt="icon"
            />
            <img
              v-else
              class="s-admin-partners__item-icon"
              @click="togglePublishedPartner(partner)"
              src="icons/admin/eye-close.svg"
              alt="icon"
            />

            <img
              class="s-admin-partners__item-icon"
              @click="
                removablePartnerId = partner.id;
                popupConfirm = true;
              "
              src="icons/admin/delete.svg"
              alt="icon"
            />
            <a class="s-admin-partners__item-link" :href="partner.site" v-if="partner.site" target="_blank">
              <img class="s-admin-partners__item-icon" src="icons/admin/preview.svg" alt="icon" />
            </a>
          </div>
        </div>
        <AButton @click="resetPartner" class="s-admin-partners__create" bgColor="primary" label="Создать новую" />
      </div>
    </div>
    <MPopupConfirm
      :popupVisible="popupConfirm"
      @closePopup="
        popupConfirm = $event;
        resetRemovablePartner();
      "
      @yes="
        deletePartner(removablePartnerId);
        popupConfirm = false;
      "
      title="Вы действительно хотите удалить данного партнера?"
    />
  </section>
</template>

<script>
import './s_admin_partners.scss';
import { AButton } from '@cwespb/synergyui';
import setStorePartner from '~/api/admin/setStorePartner';
import getPartnersList from '~/api/getPartnersList';
import updatePartner from '~/api/admin/updatePartner';
import deletePartner from '~/api/admin/deletePartner';
import togglePartner from '~/api/admin/togglePublishedPartner';

export default {
  name: 'SAdminPartner',
  components: { AButton },
  props: {
    partners: {
      type: Array,
      default: () => [],
    },
  },
  data() {
    return {
      baseURL: process.env.baseUrlSys3,
      resetImage: false,
      popupConfirm: false,
      removablePartnerId: null,
      partnersList: [],
      partner: {
        site: '',
        logo_url: '',
        published: true,
      },
      images: [],
    };
  },
  methods: {
    selectMethod() {
      if (this.partner?.id) {
        this.saveUpdatePartner();
      } else {
        this.addPartner();
      }
    },
    async addPartner() {
      try {
        const response = await setStorePartner(this.partner);
        this.updatePartnersList();
        this.resetPartner();
      } catch (error) {
        console.log(error);
      }
    },
    async deletePartner(id) {
      try {
        await deletePartner(id);
        this.updatePartnersList();
      } catch (error) {
        console.log(error);
      }
    },
    async togglePublishedPartner(partner) {
      try {
        const response = await togglePartner(partner.id);
        this.$set(partner, 'published', response.data === 'disabled');
      } catch (error) {
        console.log(error);
      }
    },
    updatePartner(partner) {
      this.partner = { ...partner };
      this.images = [partner.logo_url];
    },
    async saveUpdatePartner() {
      try {
        const response = await updatePartner(this.partner);
        this.updatePartnersList();
        this.resetPartner();
      } catch (error) {
        console.log(error);
      }
    },
    resetPartner() {
      this.partner = {
        site: '',
        logo_url: '',
        published: true,
      };
      this.images = [];
    },
    async updatePartnersList() {
      try {
        const response = await getPartnersList();
        this.partnersList = response.data;
      } catch (error) {
        console.log(error);
      }
    },
    resetRemovablePartner() {
      this.removablePartnerId = null;
    },
  },
  computed: {},
  mounted() {
    this.updatePartnersList();
  },
};
</script>

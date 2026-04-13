<script>
/* eslint-disable camelcase */
</script>
<template>
  <section class="s-admin-professions">
    <div class="s-admin-professions__row">
      <div class="s-admin-professions__info">
        <div class="s-admin-professions__box">
          <h3 class="s-admin-professions__box-title a-start-font-md-s mb-24">Основная информация</h3>
          <div class="s-admin-professions__group">
            <div class="s-admin-professions__box-text">Название</div>
            <AInput v-model="prof.name" placeholder="Что за профессия?" />
          </div>

          <div class="s-admin-professions__group s-admin-professions__group--select">
            <div class="s-admin-professions__box-text">К какой индустрии относится?</div>
            <ASelect
              class="s-admin-professions__select"
              @change="selectIndustryHandler"
              :options="industriesIds"
              :placeholder="currentIndustry ? `${currentIndustry.index}` : `${industriesIds.length}`"
              :key="key"
            />
          </div>

          <div class="s-admin-professions__group">
            <div class="s-admin-professions__box-text">Логотип профессии</div>
            <APreviewLogo
              class="s-admin-professions__preview"
              :logosList="logos"
              :triggerReset="resetLogos"
              folderType="professionslogo"
              @getPreviewLogos="prof.logoImage = $event[0]"
            />
          </div>

          <div class="s-admin-professions__group">
            <div class="s-admin-professions__box-text">Описание профессии</div>
            <VueEditor
              v-model="prof.description"
              class="s-admin-professions__editor"
              placeholder="Не более 400 символов"
            />
          </div>

          <div class="s-admin-professions__group">
            <div class="s-admin-professions__box-text">Коды специальности</div>
            <AInput
              v-for="(item, i) in prof.specializations"
              :key="i"
              v-model="item.code"
              placeholder="00.00.01  Дизайн"
            />
            <AButton
              class="s-admin-professions__btn-add"
              iconType="si-plus"
              iconPosition="left"
              label="Добавить ещё"
              @click="addSpecializations"
              :disabled="prof.specializations.length === 3"
            />
          </div>

          <div class="s-admin-professions__group">
            <div class="s-admin-professions__box-text">Необходимые предметы</div>
            <AInput
              v-for="(item, i) in prof.subjects"
              :key="i"
              v-model="item.name"
              placeholder="Какой предмет нужен для поступления?"
            />
            <AButton
              class="s-admin-professions__btn-add"
              iconType="si-plus"
              iconPosition="left"
              label="Добавить ещё"
              @click="addSubjects"
              :disabled="prof.subjects.length === 3"
            />
          </div>

          <div class="s-admin-professions__group">
            <div class="s-admin-professions__box-text">Видеоролик</div>
            <AInput v-model="prof.video_url" placeholder="Ссылка на youtube" />
          </div>

          <div class="s-admin-professions__group">
            <div class="s-admin-professions__box-text">Изображение вместо видеоролика</div>
            <APreview
              class="s-admin-professions__preview"
              :imageList="images"
              :triggerReset="resetImage"
              folderType="professions"
              @getPreviewImages="prof.videoImage = $event[0]"
            />
          </div>
        </div>

        <div class="s-admin-professions__box">
          <h3 class="s-admin-professions__box-title a-start-font-md-s">Чем занимается специалист?</h3>
          <div class="s-admin-professions__box-text mb-24">В трёх пунктах, не более 70 символов</div>
          <div class="s-admin-professions__box-container">
            <AInput
              class="s-admin-professions__textarea"
              v-for="(item, i) in prof.duties"
              v-model="item.name"
              :key="i"
              :placeholder="`Пункт ${i + 1}`"
              type="textarea"
            />
          </div>
        </div>

        <div class="s-admin-professions__box">
          <h3 class="s-admin-professions__box-title a-start-font-md-s">Эта профессия для тебя, если</h3>
          <div class="s-admin-professions__box-text mb-24">В пяти пунктах, не более 70 символов</div>
          <div class="s-admin-professions__box-container">
            <AInput
              class="s-admin-professions__textarea"
              v-for="(inclination, i) in prof.inclinations"
              v-model="inclination.name"
              :key="i"
              :placeholder="`Пункт ${i + 1}`"
              type="textarea"
            />
          </div>
        </div>

        <div class="s-admin-professions__box">
          <h3 class="s-admin-professions__box-title a-start-font-md-s">Тебе пригодятся</h3>
          <div class="s-admin-professions__box-text mb-24">
            Заполните от 1 до 100 (наиболее востребованные — ближе к 100)
          </div>
          <div class="s-admin-professions__box-container">
            <div class="s-admin-professions__input--grade" v-for="skill in prof.professionSkills" :key="skill.id">
              <label class="s-admin-professions__input--checkbox">
                <input type="checkbox" class="a-input-check" v-model="skill.advise" />
                <i class="si-done"></i>
              </label>
              <AInput
                class="s-admin-professions__input--grow"
                v-model="skill.score"
                placeholder="Количество баллов"
                :label="skill.name"
                attrType="number"
              />
            </div>
          </div>
        </div>

        <div class="s-admin-professions__box">
          <AButton
            @click="chooseMethod"
            :disabled="submitDisabled"
            class="s-admin-professions__submit"
            bgColor="accent"
            label="Сохранить"
          />
        </div>
      </div>

      <div class="s-admin-professions__box s-admin-professions__box--list" ref="list">
        <h3 class="s-admin-professions__box-title a-start-font-md-s mb-24">Уже добавлены:</h3>
        <div class="accordeon">
          <div
            :class="[
              'accordeon__item',
              { active: industry.id === currentIndustry.id && industry.professions.data.length },
            ]"
            v-for="industry in industriesList"
            :key="industry.id"
          >
            <div class="accordeon__item-heading" @click="setCurrentIndustry(industry)">
              <div class="accordeon__item-number" v-html="industry.professions.data.length"></div>
              <div class="accordeon__item-title a-start-font-sm" v-html="industry.name"></div>
              <div :class="['accordeon__item-arrow', { disabled: industry.professions.data.length === 0 }]">
                <img src="icons/admin/arrow-bottom.svg" alt="icon" />
              </div>
            </div>
            <div class="accordeon__content">
              <div class="accordeon__content-item" v-for="prof in industry.professions.data" :key="prof.id">
                <div class="accordeon__content-text" v-html="prof.name"></div>
                <img
                  @click="setCurrentProfession(prof, industry)"
                  class="accordeon__content-icon"
                  src="icons/admin/pen.svg"
                  alt="icon"
                />

                <img
                  v-if="prof.published"
                  @click="togglePublishedProfession(prof.id)"
                  class="accordeon__content-icon"
                  src="icons/admin/eye.svg"
                  alt="icon"
                />
                <img
                  v-else
                  @click="togglePublishedProfession(prof.id)"
                  class="accordeon__content-icon"
                  src="icons/admin/eye-close.svg"
                  alt="icon"
                />

                <img
                  @click="
                    removableProfId = prof.id;
                    popupConfirm = true;
                  "
                  class="accordeon__content-icon"
                  src="icons/admin/delete.svg"
                  alt="icon"
                />
                <a class="accordeon__content-link" :href="`/profession/${prof.slug}`" target="_blank">
                  <img class="accordeon__content-icon" src="icons/admin/preview.svg" alt="icon" />
                </a>
              </div>
            </div>
          </div>
        </div>
        <AButton
          @click="
            resetProfession();
            scrollToTopWindow();
          "
          class="s-admin-professions__create"
          bgColor="primary"
          label="Создать новую"
        />
      </div>
    </div>
    <MPopupConfirm
      :popupVisible="popupConfirm"
      @closePopup="
        popupConfirm = $event;
        resetRemovableProf();
      "
      @yes="
        deleteProfession(removableProfId);
        popupConfirm = false;
      "
      title="Вы действительно хотите удалить данную страницу?"
    />
  </section>
</template>

<script>
import './s_admin_professions.scss';
import { AButton } from '@cwespb/synergyui';
import setStoreProfessions from '~/api/admin/setStoreProfessions';
import professionDetail from '~/api/admin/professionDetail';
import togglePublishedProfession from '~/api/admin/togglePublishedProfession';
import updateProfession from '~/api/admin/updateProfession';
import deleteProfession from '~/api/admin/deleteProfession';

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
      popupConfirm: false,
      removableProfId: null,
      prof: {
        name: '',
        description: '',
        industry_id: null,
        video_url: '',
        videoImage: '',
        logoImage: '',
        inclinations: [{ name: '' }, { name: '' }, { name: '' }, { name: '' }, { name: '' }],
        duties: [{ name: '' }, { name: '' }, { name: '' }],
        specializations: [{ code: '' }],
        subjects: [{ name: '' }],
        professionSkills: [
          {
            skill_id: 2,
            score: '',
            advise: false,
            name: 'Пространственные способности',
          },
          {
            skill_id: 3,
            score: '',
            advise: false,
            name: 'Стрессоустойчивость',
          },
          {
            skill_id: 4,
            score: '',
            advise: false,
            name: 'Управление вниманием',
          },
          {
            skill_id: 5,
            score: '',
            advise: false,
            name: 'Критическое мышление',
          },
          {
            skill_id: 1,
            score: '',
            advise: false,
            name: 'Логическое мышление',
          },
          {
            skill_id: 6,
            score: '',
            advise: false,
            name: 'Коммуникативность',
          },
          {
            skill_id: 7,
            score: '',
            advise: false,
            name: 'Умение работать в команде',
          },
          {
            skill_id: 8,
            score: '',
            advise: false,
            name: 'Эмоциональный интеллект',
          },
          {
            skill_id: 9,
            score: '',
            advise: false,
            name: 'Ответственность',
          },
          {
            skill_id: 10,
            score: '',
            advise: false,
            name: 'Креативность',
          },
          {
            skill_id: 11,
            score: '',
            advise: false,
            name: 'Цифровые навыки',
          },
        ],
      },
      skillsData: [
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
      currentIndustry: {},
      industriesIds: [],
      industriesList: [],
      profEmpty: {},
      images: [],
      logos: [],
      resetImage: false,
      resetLogos: false,
      key: 0,
    };
  },
  methods: {
    async updateIndustriesList() {
      this.$emit('updateIndustries', 'directions,professions');
    },
    addSpecializations() {
      const specialization = { code: '' };
      this.prof.specializations.push(specialization);
    },
    addSubjects() {
      const subject = { name: '' };
      this.prof.subjects.push(subject);
    },
    selectIndustryHandler(id) {
      this.prof.industry_id = id;
    },
    async setCurrentProfession(profession, industry) {
      try {
        const resp = await professionDetail(profession.id);
        const { id, name, description, video_url, inclinations, duties, specializations, subjects, professionSkills } =
          resp;
        const videoImage = resp?.videoImageURL?.slice(resp.videoImageURL.indexOf('uploads'));
        const logoImage = resp?.logoImageURL?.slice(resp.logoImageURL.indexOf('uploads'));
        this.images = [videoImage || ''];
        this.logos = [logoImage || ''];
        this.prof = {
          id,
          name,
          videoImage,
          logoImage,
          description: description,
          industry_id: industry.id,
          video_url: video_url,
          inclinations: this.mergeArray('inclinations', inclinations.data),
          duties: this.mergeArray('duties', duties.data),
          specializations: this.mergeArray('specializations', specializations.data),
          subjects: this.mergeArray('subjects', subjects.data),
          professionSkills: this.mergeArray('professionSkills', professionSkills.data),
        };
      } catch (err) {
        this.$emit('showMessage', { visible: true, title: 'Что-то пошло не так...' });
      }
    },
    mergeArray(key, arr) {
      const prof = this.getEmptyProfession();
      const list = prof[key];
      arr.forEach((item, i) => {
        if (key === 'professionSkills' && arr.length) {
          const { score, skill_id, advise } = item;
          const listItemIndex = list.findIndex((listItem) => Number(listItem.skill_id) === Number(skill_id));
          list[listItemIndex] = { score, advise, skill_id, name: this.getProfessionSkillDetail(skill_id) };
        } else {
          list[i] = item;
        }
      });

      return list;
    },
    getProfessionSkillDetail(id) {
      const foundSkill = this.skillsData.find((skill) => Number(skill.id) === Number(id));
      return foundSkill?.name;
    },
    async saveUpadteProf() {
      const requestData = Object.assign({}, this.prof);
      requestData.specializations.forEach((subject) => delete subject?.name);
      requestData.professionSkills.forEach((skill) => {
        const copySkill = skill;
        delete copySkill?.name;
        copySkill.score = Number(copySkill.score);
      });
      try {
        const resp = await updateProfession(requestData);
        this.$emit('showMessage', { visible: true, title: 'Профессия обновлена.' });
        this.updateIndustriesList();
        this.resetProfession();
      } catch (err) {
        this.$emit('showMessage', { visible: true, title: 'Профессия не обновлена.' });
        this.resetProfession();
      }
    },
    async addProfession() {
      const requestData = Object.assign({}, this.prof);
      requestData.professionSkills.forEach((skill) => {
        const copySkill = skill;
        copySkill.score = Number(copySkill.score);
        delete skill.name;
      });
      try {
        const resp = await setStoreProfessions(requestData);
        this.$emit('showMessage', { visible: true, title: 'Профессия добавлена.' });
        this.updateIndustriesList();
        this.resetProfession();
      } catch (err) {
        this.$emit('showMessage', { visible: true, title: 'Профессия не добавлена.' });
        this.resetProfession();
      }
    },
    chooseMethod() {
      if (this.prof.id) {
        this.saveUpadteProf();
      } else {
        this.addProfession();
      }
    },
    async togglePublishedProfession(id) {
      try {
        const resp = await togglePublishedProfession(id);
        const currentProffesion = this.currentIndustry?.professions?.data?.find((item) => item.id === id);
        this.$set(currentProffesion, 'published', resp === 'enabled');
      } catch (err) {
        this.$emit('showMessage', { visible: true, title: 'Публикация не отключена' });
      }
    },
    async deleteProfession(id) {
      try {
        await deleteProfession(id);
        this.updateIndustriesList();
        this.$emit('showMessage', { visible: true, title: 'Профессия удалена.' });
      } catch (err) {
        this.$emit('showMessage', { visible: true, title: 'Профессия не удалена.' });
      }
    },
    setCurrentIndustry(industry) {
      if (this.currentIndustry.id === industry.id) {
        this.currentIndustry = false;
      } else {
        this.resetProfession();
        this.currentIndustry = industry;
        this.currentIndustry.index = this.industriesIds.findIndex((item, i) => industry.id === Number(item.value));
      }
    },
    resetProfession() {
      this.prof = this.getEmptyProfession();
      this.resetImage = !this.resetImage;
      this.resetLogos = !this.resetLogos;
      this.currentIndustry = {};
      this.key += 1;
    },
    getEmptyProfession() {
      this.currentIndustry = {};
      this.key += 1;
      return {
        name: '',
        description: '',
        industry_id: null,
        video_url: '',
        videoImage: '',
        logoImage: '',
        inclinations: [{ name: '' }, { name: '' }, { name: '' }, { name: '' }, { name: '' }],
        duties: [{ name: '' }, { name: '' }, { name: '' }],
        specializations: [{ code: '' }],
        subjects: [{ name: '' }],
        professionSkills: [
          {
            skill_id: 2,
            score: '',
            advise: false,
            name: 'Пространственные способности',
          },
          {
            skill_id: 3,
            score: '',
            advise: false,
            name: 'Стрессоустойчивость',
          },
          {
            skill_id: 4,
            score: '',
            advise: false,
            name: 'Управление вниманием',
          },
          {
            skill_id: 5,
            score: '',
            advise: false,
            name: 'Критическое мышление',
          },
          {
            skill_id: 1,
            score: '',
            advise: false,
            name: 'Логическое мышление',
          },
          {
            skill_id: 6,
            score: '',
            advise: false,
            name: 'Коммуникативность',
          },
          {
            skill_id: 7,
            score: '',
            advise: false,
            name: 'Умение работать в команде',
          },
          {
            skill_id: 8,
            score: '',
            advise: false,
            name: 'Эмоциональный интеллект',
          },
          {
            skill_id: 9,
            score: '',
            advise: false,
            name: 'Ответственность',
          },
          {
            skill_id: 10,
            score: '',
            advise: false,
            name: 'Креативность',
          },
          {
            skill_id: 11,
            score: '',
            advise: false,
            name: 'Цифровые навыки',
          },
        ],
      };
    },
    resetRemovableProf() {
      this.removableProfId = null;
    },
    scrollToTopWindow() {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
  },
  computed: {
    submitDisabled() {
      const {
        name,
        description,
        industry_id,
        /* video_url, */
        inclinations,
        /* duties,
        specializations,
        subjects, */
        professionSkills,
      } = this.prof;
      return !(
        (
          name &&
          description &&
          industry_id &&
          /* video_url && */
          inclinations.length &&
          inclinations.some((inclination) => inclination.name) &&
          /* duties.length &&
        duties.some((duty) => duty.name) && */
          /* specializations.length &&
        specializations.some((specialization) => specialization.code) && */
          professionSkills.length &&
          professionSkills.some((subject) => subject.score)
        )
        /* &&
        subjects.length &&
        subjects.some((subject) => subject.name) */
      );
    },
  },
  watch: {
    industries() {
      this.industriesIds = this.industries.map(({ id, name }) => ({ value: `${id}`, label: name }));
      this.industriesList = this.industries;
    },
  },
  mounted() {
    this.profEmpty = JSON.parse(JSON.stringify(this.prof));
    this.$nextTick(() => {
      this.industriesIds = this.industries.map(({ id, name }) => ({ value: `${id}`, label: name }));
      this.industriesList = this.industries;
    });
  },
};
</script>

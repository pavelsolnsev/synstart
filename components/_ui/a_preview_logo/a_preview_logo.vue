<template>
  <div :class="`a-preview ${!multiple ? 'a-preview--single' : ''}`">
    <label class="a-preview__drag" @dragover="dragover" @dragleave="dragleave" @drop="drop">
      <div class="a-preview__drag-text">Загрузить</div>
      <input multiple class="a-preview__input" type="file" @change="addFile('file')" ref="file" />
    </label>
    <div class="a-preview__images" v-if="logos.length">
      <div class="a-preview__image" v-for="(image, i) in logos" :key="i">
        <img :src="`${baseUrl}/${image}`" alt="logo" />
        <i class="a-preview__delete si-close" @click.prevent="remove(logos.indexOf(image))"></i>
      </div>
    </div>
  </div>
</template>

<script>
import imageStore from '~/api/upload';

export default {
  name: 'APreviewLogo',

  components: {},

  props: {
    multiple: {
      type: Boolean,
      default: false,
    },
    triggerReset: {
      type: Boolean,
      default: false,
    },
    logosList: {
      type: Array,
      default: () => [],
    },
    folderType: {
      type: String,
      default: 'industries',
    },
  },

  data() {
    return {
      logos: [],
      token: '',
      baseUrl: process.env.baseUrlSys3,
    };
  },

  watch: {
    logos() {
      this.$emit('getPreviewLogos', this.logos);
    },
    triggerReset() {
      this.logos = [];
    },
    logosList() {
      this.logos = [...this.logosList];
    },
  },

  methods: {
    addFile() {
      const filesList = Object.values(this.$refs.file.files);

      if (this.checkFilesSize() && this.checkFilesType()) {
        filesList.forEach(async (file) => {
          if (this.multiple && this.logos.length <= 2) this.logos.push(await this.imageUpload(file));
          if (!this.multiple) this.logos = [await this.imageUpload(file)];
        });
      } else if (this.$refs.file.files.length !== 0) {
        // eslint-disable-next-line no-alert
        alert('Размер файла больше 5мб или неподходящий тип файла');
      }
    },
    async imageUpload(file) {
      const data = new FormData();
      data.append('file', file);
      data.append('entity', this.folderType);
      const resp = await imageStore(data);
      return resp.data;
    },
    checkFilesSize() {
      return Object.values(this.$refs.file.files).some((item) => item.size < 5000000);
    },
    checkFilesType() {
      return Object.values(this.$refs.file.files).some(
        (item) => item.type.match('image.*') || item.type.match('pdf.*'),
      );
    },
    dragover(event) {
      event.preventDefault();
      if (!event.currentTarget.classList.contains('drag-in')) {
        event.currentTarget.classList.remove('dragged');
        event.currentTarget.classList.add('drag-in');
      }
    },
    dragleave(event) {
      event.currentTarget.classList.add('dragged');
      event.currentTarget.classList.remove('drag-in');
    },
    drop(event) {
      event.preventDefault();
      this.$refs.file.files = event.dataTransfer.files;
      this.addFile();
      event.currentTarget.classList.add('dragged');
      event.currentTarget.classList.remove('drag-in');
    },
    remove(i) {
      this.logos.splice(i, 1);
    },
  },

  mounted() {
    if (this.logosList.length) {
      this.logos = this.logosList;
    }
  },
};
</script>

<template>
  <div class="message-info-index app-container">
    <index-search @doQuery="doQuery" />
    <index-table ref="indexTable" />
  </div>
</template>

<script>
import indexTable from "./index-table.vue";
import indexSearch from "./index-search.vue";
export default {
  name: "message-info-index",
  components: {
    indexTable,
    indexSearch,
  },
  data() {
    return {};
  },
  computed: {},
  mounted() {},
  methods: {
    doQuery(option) {
      if (option.isReset) this.$refs.indexTable.resetQuery(option);
      else this.$refs.indexTable.getList(option);
    },
  },
};
</script>

<style lang="scss" scoped>
.message-info-index {
}
</style>

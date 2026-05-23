<template>
  <div class="ui text container">
    <div class="ui segment raised">
      <h2 class="ui dividing header">
        <i class="info circle icon"></i>
        <div class="content">
          Response Detail
          <div class="sub header">Thông tin chi tiết mã lỗi hỗ trợ</div>
        </div>
      </h2>

      <div v-if="loading" class="ui active centered inline loader"></div>

      <div v-else-if="helpdesk" class="ui form">
        <div class="field">
          <label>Issue Code</label>
          <div class="ui input fluid">
            <input type="text" readonly :value="helpdesk.issueCode" />
          </div>
        </div>

        <div class="field">
          <label>Response Content</label>
          <div class="ui message grey">
            <p>{{ helpdesk.responseText }}</p>
          </div>
        </div>

        <div class="field">
          <label>Priority</label>
          <div :class="['ui label large', getPriorityColor(helpdesk.priority)]">
            {{ helpdesk.priority }}
          </div>
        </div>

        <div class="ui divider"></div>

        <div class="actions">
          <router-link to="/" class="ui button">
            <i class="arrow left icon"></i> Back
          </router-link>
          
          <router-link :to="'/edit/' + helpdesk._id" class="ui blue button">
            <i class="edit icon"></i> Edit
          </router-link>
        </div>
      </div>

      <div v-else class="ui negative message">
        <p>Không tìm thấy dữ liệu phản hồi này.</p>
      </div>
    </div>
  </div>
</template>

<script>
import { api } from '../helpers/api'; // Đảm bảo import đúng file api.js của bạn

export default {
  name: 'response-detail',
  data() {
    return {
      helpdesk: null,
      loading: true
    };
  },
  async created() {
    // Lấy ID từ URL thông qua $route.params
    const id = this.$route.params.id;
    try {

      this.helpdesk = await api.getResponses(id);
    } catch (error) {
      console.error("Lỗi khi load detail:", error);
    } finally {
      this.loading = false;
    }
  },
  methods: {
    getPriorityColor(p) {
      if (p === 'High') return 'red';
      if (p === 'Medium') return 'yellow';
      return 'green';
    }
  }
};
</script>

<style scoped>
label { font-weight: bold !important; }
.segment { margin-top: 30px; }
</style>
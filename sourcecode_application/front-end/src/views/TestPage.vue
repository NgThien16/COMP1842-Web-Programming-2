<template>
  <div class="ui container" style="margin-top: 40px;">
    <h1 class="ui header">
      <i class="graduation cap icon"></i>
      <div class="content">Helpdesk Training Mode</div>
    </h1>

    <div v-if="responses.length < 3" class="ui warning message">
      <div class="header">Not enough data!</div>
      <p>You need at least 3 helpdesk responses in the database to start training.</p>
    </div>

    <div v-else>
      <helpdesk-test :data="responses"></helpdesk-test>
    </div>
  </div>
</template>

<script>
import { api } from '../helpers/api';
import HelpdeskTest from '../components/HelpdeskTest.vue';

export default {
  components: { 'helpdesk-test': HelpdeskTest },
  data() {
    return { responses: [] };
  },
  async mounted() {
    this.responses = await api.getAll();
  }
};
</script>
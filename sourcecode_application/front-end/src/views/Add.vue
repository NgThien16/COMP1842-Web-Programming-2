<template>
  <div class="ui text container" style="margin-top: 50px;">
    <div class="ui segment raised padded">
      <h2 class="ui header dividing"><i class="plus circle blue icon"></i>Add New Response</h2>
      
      <div class="ui form">
        <div class="field" :class="{ error: errors.issueCode }">
          <label>Issue Code</label>
          <input v-model="form.issueCode" placeholder="e.g. PWD_01" @blur="validateField('issueCode')" />
          <div v-if="errors.issueCode" class="ui basic red pointing label">{{ errors.issueCode }}</div>
        </div>

        <div class="field" :class="{ error: errors.responseText }">
          <label>Response Content</label>
          <textarea v-model="form.responseText" placeholder="Type the support message here..." rows="3"></textarea>
          <div v-if="errors.responseText" class="ui basic red pointing label">{{ errors.responseText }}</div>
        </div>

        <div class="field">
          <label>Priority</label>
          <select class="ui dropdown" v-model="form.priority">
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
          </select>
        </div>

        <div class="ui divider"></div>

        <button class="ui blue fluid large button" @click="handleSave">
          <i class="save icon"></i> Create Response
        </button>
        <router-link to="/" class="ui fluid button basic" style="margin-top: 10px;">Cancel</router-link>
      </div>
    </div>
  </div>
</template>

<script>
import { api } from "../helpers/api";

export default {
  data() {
    return {
      form: {
        issueCode: "",
        responseText: "",
        priority: "Low"
      },
      errors: {
        issueCode: "",
        responseText: ""
      }
    };
  },
  methods: {
    validateField(field) {
      if (!this.form[field].trim()) {
        this.errors[field] = "This field is required!";
      } else {
        this.errors[field] = "";
      }
    },

    validateForm() {
      let isValid = true;
      this.errors = { issueCode: "", responseText: "" };

      if (!this.form.issueCode.trim()) {
        this.errors.issueCode = "Issue Code is required!";
        isValid = false;
      }

      if (!this.form.responseText.trim()) {
        this.errors.responseText = "Response Text cannot be empty!";
        isValid = false;
      } else if (this.form.responseText.length < 10) {
        this.errors.responseText = "Response must be at least 10 characters.";
        isValid = false;
      }

      return isValid;
    },

    async handleSave() {
      if (this.validateForm()) {
       try {
      await api.create(this.form);
      this.$router.push({ path: '/', query: { success: 'created' } });
      
      if (this.$route.path !== '/') {
        this.$router.push("/").catch(err => {
           if (err.name !== 'NavigationDuplicated') throw err;
        });
      }
    } catch (err) {
      console.error(err);
    }
  }
}
  }
};
</script>
<template>
  <div class="ui text container" style="margin-top: 50px;">
    <div class="ui segment raised padded">
      <h2 class="ui header dividing">
        <i class="edit orange icon"></i>
        <div class="content">
          Edit Response
          <div class="sub header">Update for error code: {{ originalCode }}</div>
        </div>
      </h2>
      
      <div class="ui form">
        <div class="field" :class="{ error: errors.issueCode }">
          <label>Issue Code</label>
          <input v-model="form.issueCode" placeholder="e.g. PWD_01" @blur="validateField('issueCode')" />
          <div v-if="errors.issueCode" class="ui basic red pointing label">{{ errors.issueCode }}</div>
        </div>

        <div class="field" :class="{ error: errors.responseText }">
          <label>Response Content</label>
          <textarea v-model="form.responseText" rows="5" placeholder="Update the message..."></textarea>
          <div v-if="errors.responseText" class="ui basic red pointing label">{{ errors.responseText }}</div>
        </div>

        <div class="field">
          <label>Priority Level</label>
          <select class="ui dropdown" v-model="form.priority">
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
          </select>
        </div>

        <div class="ui divider"></div>

        <div class="ui grid">
          <div class="eight wide column">
            <button class="ui fluid large orange button" @click="handleUpdate">
              <i class="save icon"></i> Update Changes
            </button>
          </div>
          <div class="eight wide column">
            <router-link to="/" class="ui fluid large button">Cancel</router-link>
          </div>
        </div>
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
        priority: ""
      },
      errors: {
        issueCode: "",
        responseText: ""
      },
      originalCode: "" 
    };
  },
  async mounted() {
    const id = this.$route.params.id;
    const data = await api.getResponses(id); 
    if (data) {
      this.form = data; 
      this.originalCode = data.issueCode;
    }
  },
  methods: {
    validateField(field) {
      if (!this.form[field] || !this.form[field].trim()) {
        this.errors[field] = "This field is required!";
      } else {
        this.errors[field] = "";
      }
    },

    validateForm() {
      let isValid = true;
      this.errors = { issueCode: "", responseText: "" };

      if (!this.form.issueCode || !this.form.issueCode.trim()) {
        this.errors.issueCode = "Issue Code is required!";
        isValid = false;
      }

      if (!this.form.responseText || !this.form.responseText.trim()) {
        this.errors.responseText = "Response Text cannot be empty!";
        isValid = false;
      } else if (this.form.responseText.length < 10) {
        this.errors.responseText = "Response must be at least 10 characters.";
        isValid = false;
      }

      return isValid;
    },

    async handleUpdate() {
      if (this.validateForm()) {
        try {
          await api.update(this.form); 
          this.$router.push({ path: '/', query: { success: 'updated' } });
        } catch (error) {
          console.error(error);
        }
      }
    }
  }
};
</script>
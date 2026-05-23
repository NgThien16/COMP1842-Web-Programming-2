<template>
  <div class="ui container" style="margin-top: 40px;">
    
    <transition name="fade">
      <div v-if="successMessage" class="ui success message floating-toast">
        <i class="check circle icon"></i>
        <div class="content">
          <div class="header">Success!</div>
          <p>{{ successMessage }}</p>
        </div>
      </div>
    </transition>

    <div class="ui clearing segment basic" style="padding-left: 0; padding-right: 0;">
      <h2 class="ui left floated header">
        <i class="list alternate outline icon"></i>
        <div class="content">
          Helpdesk Response Library
          <div class="sub header">Manage technical support responses.</div>
        </div>
      </h2>
      
      <router-link to="/add" class="ui right floated primary button">
        <i class="plus icon"></i> Add New Response
      </router-link>
    </div>
    <div class="ui segment secondary" style="margin-bottom: 20px; display: flex; gap: 15px; align-items: center;">
  <div class="ui icon input" style="flex: 1;">
    <input type="text" v-model="searchQuery" placeholder="Search by code or text...">
    <i class="search icon"></i>
  </div>

  <div style="display: flex; align-items: center; gap: 10px;">
    <label><b>Priority:</b></label>
    <select v-model="filterPriority" class="ui dropdown" style="padding: 8px; border-radius: 4px; border: 1px solid #ddd;">
      <option value="">All Priorities</option>
      <option value="High">High</option>
      <option value="Medium">Medium</option>
      <option value="Low">Low</option>
    </select>
  </div>
</div>

<table class="ui celled striped table shadow-box">
      <thead>
        <tr>
          <th><i class="hashtag icon"></i> Issue Code</th>
          <th><i class="align left icon"></i> Response Text</th>
          <th class="center aligned"><i class="flag icon"></i> Priority</th>
          <th class="center aligned"><i class="settings icon"></i> Actions</th>
        </tr>
      </thead>
      
      <tbody>
        <tr v-for="item in filteredResponses" :key="item._id">
          <td class="collapsing"><strong>{{ item.issueCode }}</strong></td>
          <td>{{ truncateText(item.responseText, 100) }}</td>
          <td class="center aligned">
            <div :class="['ui label', getPriorityClass(item.priority)]">
              {{ item.priority }}
            </div>
          </td>
          <td class="center aligned collapsing">
            <div class="ui small basic icon buttons">
              <router-link :to="'/edit/' + item._id" class="ui button" title="Edit">
                <i class="edit green icon"></i>
              </router-link>
              <button @click="deleteItem(item._id)" class="ui button" title="Delete">
                <i class="trash red icon"></i>
              </button>
            </div>
          </td>
        </tr>
        
        <tr v-if="filteredResponses.length === 0">
          <td colspan="4" class="center aligned" style="padding: 40px;">
            <div class="ui icon header grey">
              <i class="search icon"></i>
              <div class="content">
                No matching responses found.
                <div class="sub header">Try adjusting your search or filter.</div>
              </div>
            </div>
          </td>
        </tr>
      </tbody>
    </table>

    <div v-if="showDeleteModal" class="ui dimmer modals page active visible">
      <div class="ui mini modal active visible" style="top: 25%; display: block !important;">
        <div class="header"><i class="trash red icon"></i> Confirm Delete</div>
        <div class="content">
          <p>Delete response for <b>{{ selectedItemCode }}</b>?</p>
        </div>
        <div class="actions">
          <button class="ui basic button" @click="cancelDelete">Cancel</button>
          <button class="ui red right labeled icon button" @click="executeDelete">
            Delete <i class="checkmark icon"></i>
          </button>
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
      responses: [],
      showDeleteModal: false,  
      selectedItemId: null,     
      selectedItemCode: '',
      successMessage:""  ,
      searchQuery: '',     
      filterPriority: ''
    };
  },
  async mounted() {
    await this.fetchData();
    if (this.$route.query.success === 'created') {
    this.showToast("New response added successfully!");
    this.$router.replace({ query: null });
    }
    else if (this.$route.query.success === 'updated') {
    this.showToast("Response updated successfully!");
    this.$router.replace({ query: null });
    }
  },
  computed: {
    filteredResponses() {
      return this.responses.filter(item => {
        const s = this.searchQuery.toLowerCase();
        const matchesSearch = 
          item.issueCode.toLowerCase().includes(s) || 
          item.responseText.toLowerCase().includes(s);

        const matchesPriority = 
          this.filterPriority === '' || 
          item.priority === this.filterPriority;

        return matchesSearch && matchesPriority;
      });
    }
  },
  methods: {
    showToast(msg) {
      this.successMessage = msg;
      setTimeout(() => {
        this.successMessage = '';
      }, 3000);
    },
    async fetchData() {
      this.responses = await api.getAll();
    },


    deleteItem(id) {
      const item = this.responses.find(i => i._id === id);
      if (item) {
        this.selectedItemId = id;
        this.selectedItemCode = item.issueCode;
        this.showDeleteModal = true; 
      }
    },
    cancelDelete() {
      this.showDeleteModal = false;
      this.selectedItemId = null;
      this.selectedItemCode = '';
    },

    async executeDelete() {
      try {
        await api.delete(this.selectedItemId);
        this.showDeleteModal = false;    
        await this.fetchData();            
        this.showToast("The response has been deleted successfully!");
      } catch (error) {
        console.error("Delete error:", error);
      }
    },

    truncateText(text, limit) {
      if (!text) return "";
      return text.length > limit ? text.substring(0, limit) + "..." : text;
    },

    getPriorityClass(priority) {
      const p = priority ? priority.toLowerCase() : "";
      if (p === "high") return "red";
      if (p === "medium") return "yellow";
      if (p === "low") return "green";
      return "";
    }
  }
};
</script>

<style scoped>
.floating-toast {
  position: fixed !important; 
  top: 30px !important;       
  right: 30px !important;     
  left: auto !important;     
  z-index: 99999 !important;
  width: 350px !important;
  display: block !important;
  box-shadow: 0 8px 20px rgba(0,0,0,0.15) !important;
  border-left: 5px solid #21ba45 !important;
  pointer-events: none;
  }

.fade-enter-active, .fade-leave-active {
  transition: all 0.4s ease;
}

.fade-enter {
  opacity: 0;
  transform: translateX(50px); 
}

.fade-leave-to {
  opacity: 0;
  transform: scale(0.9); 
}
.shadow-box {
  box-shadow: 0 2px 15px rgba(0,0,0,0.1) !important;
  border: none !important;
}
.ui.table thead th {
  background-color: #f9fafb !important;
}
.ui.mini.modal {
  border-radius: 8px;
  box-shadow: 0 10px 25px rgba(0,0,0,0.2);
}

.ui.dimmer {
  background-color: rgba(0, 0, 0, 0.6);
  backdrop-filter: blur(2px);
}
</style>
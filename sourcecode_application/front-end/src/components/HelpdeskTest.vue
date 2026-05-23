<template>
  <div class="ui segment pilled shadow-box">
    <h3 class="ui dividing header">Question {{ currentIndex + 1 }} of 5</h3>
    
    <div class="ui message info">
      <div class="header">Support Response:</div>
      <p style="font-size: 1.2em; font-style: italic;">"{{ currItem.responseText }}"</p>
    </div>

    <form @submit.prevent="onSubmit" class="ui form">
      <div class="field">
        <label>Type the correct Issue Code (e.g., WIFI_01):</label>
        <input 
          type="text"
          v-model="userAnswer" 
          placeholder="Enter code here..." 
          :disabled="testOver"
          autocomplete="off"
        >
      </div>

      <button class="ui positive button" :disabled="testOver || !userAnswer">Submit Answer</button>
    </form>

    <div v-if="testOver" class="ui segment center aligned" :class="isPassed ? 'green' : 'red'" style="margin-top: 20px;">
      <h2 class="ui header">
        <i :class="isPassed ? 'check circle icon' : 'times circle icon'"></i>
        <div class="content">
          {{ isPassed ? 'PASSED' : 'FAILED' }}
          <div class="sub header">Your score: {{ score }} / 5</div>
        </div>
      </h2>

      <div v-if="!isPassed" class="ui error message" style="text-align: left;">
        <div class="header">Review these incorrect responses:</div>
        <ul class="list">
          <li v-for="(code, index) in incorrectIssues" :key="index">
             {{ code }}
          </li>
        </ul>
      </div>

      <button class="ui primary button" @click="restart">Try Again</button>
    </div>
  </div>
</template>

<script>
export default {
  props: ['data'],
  data() {
    return {
      questions: [...this.data].sort(() => 0.5 - Math.random()).slice(0, 5),
      currentIndex: 0,
      userAnswer: '',
      score: 0,
      incorrectIssues: [],
      testOver: false
    };
  },
  computed: {
    currItem() {
      return this.questions[this.currentIndex] || {};
    },
    isPassed() {
      return this.score >= 3; 
    }
  },
  methods: {
    onSubmit() {

      const input = this.userAnswer.trim().toLowerCase();
      const correct = this.currItem.issueCode.trim().toLowerCase();

      if (input === correct) {
        this.score++;
      } else {
        this.incorrectIssues.push(`Issue: ${this.currItem.issueCode} - Content: ${this.currItem.responseText.substring(0, 30)}...`);
      }

      this.userAnswer = '';
      if (this.currentIndex < this.questions.length - 1) {
        this.currentIndex++;
      } else {
        this.testOver = true;
      }
    },
    restart() {
      this.questions = [...this.data].sort(() => 0.5 - Math.random()).slice(0, 5);
      this.currentIndex = 0;
      this.score = 0;
      this.testOver = false;
      this.incorrectIssues = [];
    }
  }
};
</script>
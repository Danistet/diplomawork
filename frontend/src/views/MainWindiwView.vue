
<template>
  <div class="dashboard">
    <h1>Добро пожаловать!</h1>
    <p v-if="user">Вы вошли как: {{ user.email }}</p>
    <button @click="logout" class="logout-btn">Выйти</button>
  </div>
</template>

<script>
export default {
  name: 'DashboardView',
  data() {
    return {
      user: null
    }
  },
  mounted() {
    const userStr = localStorage.getItem('user');
    if (userStr) {
      this.user = JSON.parse(userStr);
    } else {
      this.$router.push('/');
    }
  },
  methods: {
    logout() {
      localStorage.removeItem('user');
      this.$router.push('/');
    }
  }
}
</script>

<style scoped>
.dashboard {
  text-align: center;
  padding: 2rem;
}

.logout-btn {
  margin-top: 1rem;
  padding: 0.5rem 1rem;
  background-color: #f44336;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}
</style>
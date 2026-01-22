<template>
  <div id="app">
    <div class="h1-container">
      <h1>Вход</h1>
    </div>
    <div class="login-container">
      <form @submit.prevent="handleLogin">       
        <div class="form-group">
          <label for="login">Почта:</label>
          <input 
            id="login"
            v-model="loginForm.login" 
            type="text" 
            required
            placeholder="Введите почту"
          />
        </div>

        <div class="form-group">
          <label for="password">Пароль:</label>
          <input 
            id="password"
            v-model="loginForm.password" 
            type="password" 
            required
            placeholder="Введите пароль"
          />
        </div>
          
        <div class="form-actions">
          <button type="submit" :disabled="loginLoading" class="confirm-btn">
            {{ loginLoading ? 'Загрузка...' : 'Подтвердить' }}
          </button>
        </div>
      </form>
        
      <div v-if="loginError" class="error-message">
        {{ loginError }}
      </div>

      <div v-if="currentUser" class="success-message">
        Привет, {{ currentUser.email }}!
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'App',
  data() {
    return {  
      loginLoading: false,
      loginError: null,
      currentUser: null,
      loginForm: {
        login: '',
        password: ''
      }
    }
  },
  methods: {
    async handleLogin() {
      this.loginLoading = true;
      this.loginError = null;

    try {
      const response = await fetch('/api/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(this.loginForm)
    });

    const data = await response.json();

        if (!response.ok) {
          throw new Error(data.error || 'Ошибка сервера');
        }

         if (data.success) {
          localStorage.setItem('user', JSON.stringify(data.user));
          this.$router.push('/mainwindow');
        } else {
          this.error = data.error || 'Ошибка авторизации';
        }
      } catch (error) {
        console.error('Login error:', error);
        this.loginError = error.message || 'Произошла ошибка при авторизации';
      } finally {
        this.loginLoading = false;
      }
    }
  }
}
</script>
<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  min-height: 100vh;
  background-color: #f5f5f5;
  font-family: Arial, sans-serif;
}

#app {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  justify-content: center;
  align-items: center;
  padding: 1rem;
}


.login-container {
  width: 100%;
  max-width: 400px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
}

.login-form {
  width: 100%;
  background: white;
  padding: 2rem;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
}

.login-form h1 {
  text-align: center;
  margin-bottom: 30.9rem;
  color: #333;
}
h1 {
    text-align: center;
  margin-bottom: 3.9rem;
  color: #333;
  gap: 2rem;
  font-size: 64px;
}

.form-group {
  margin-bottom: 1rem;
}

.form-group label {
  display: block;
  margin-bottom: 0.5rem;
  color: #333;
  font-weight: bold;
}

.form-group input {
  width: 100%;
  padding: 0.75rem;
  border: 1px solid #ccc;
  border-radius: 4px;
  background: #fff;
  font-size: 1rem;
}

.form-group input:focus {
  outline: none;
  border-color: #4caf50;
}

.form-actions {
  display: flex;
  justify-content: center;
  margin-top: 1rem;
}

.confirm-btn {
  padding: 0.75rem 2rem;
  border: none;
  border-radius: 4px;
  background-color: #4caf50;
  color: white;
  font-weight: bold;
  cursor: pointer;
  font-size: 1rem;
  transition: background-color 0.2s;
}

.confirm-btn:hover:not(:disabled) {
  background-color: #45a049;
}

.confirm-btn:disabled {
  background-color: #cccccc;
  cursor: not-allowed;
}

.error-message,
.success-message {
  padding: 0.75rem;
  border-radius: 4px;
  text-align: center;
  max-width: 400px;
  width: 100%;
}

.error-message {
  color: #d32f2f;
  background: rgba(211, 47, 47, 0.1);
  border: 1px solid #ffcdd2;
}

.success-message {
  color: #2e7d32;
  background: rgba(46, 125, 50, 0.1);
  border: 1px solid #c8e6c9;
}
</style>

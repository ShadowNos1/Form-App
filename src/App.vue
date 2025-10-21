<template>
  <div id="app">
    <!--Навигационная панель-->
    <nav class="navbar">
      <div class="nav-container">
        <div class="nav-logo">
          <router-link to="/" class="logo-link">Form App</router-link>
        </div>
      <div class="nav-links">
        <router-link to="/form/a" class="nav-link" :class="{ active:$route.path === '/form/a'}">Форма А</router-link>
        <router-link to="/form/b" class="nav-link" :class="{ active:$route.path === '/form/b'}">Форма B</router-link>
        <router-link to="/success" class="nav-link" :class="{ active:$route.path === '/success'}">результаты</router-link>
      </div>
      </div>
    </nav>
    <!--Тело-->
    <main class="main-content">
      <div class="container">
        <router-view />
      </div>
    </main>
    <!--Футер-->
    <footer class="footer">
      <div class="container">
        <p>&copy; 2025 Andrey Nosain Forms App Vue 3. Спасибо за внимание.</p>
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
  import { onMounted, watch } from 'vue';
  import { useRoute } from 'vue-router';

  const route = useRoute();
  //Компонент загружен
  onMounted(() => {
    console.log('риложение инициализировано');
    console.log('Текущий маршрут: ', route.path);
  });


</script>

<style scoped>
  *{
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  body{
    color: #333;
    background-color: #f8f9f8;
  }

  #app {
    min-height: 100vh;
    display: flex;
    flex-direction: column;
  }

  .navbar{
    background-color: #2c3e50;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    position: sticky;
    top: 0;
    z-index: 100;
  }

  .nav-container{
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 20px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    height: 60px;
  }

  .nav-logo .logo-link{
    font-size: 24px;
    font-weight: bold;
    color: #fff;
    text-decoration: none;
    transition: color 0.3s ease;
  }  

  .nav-logo .logo-link:hover {
    color: #3498db;
  }

  .nav-links {
    display: flex;
    gap: 30px;
  }

  .nav-link {
    color: #ecf0f1;
    text-decoration: none;
    padding: 8px 16px;
    border-radius: 4px;
    transition: all 0.3s ease;
    font-weight: 500;
    position: relative;
  }

  .nav-link:hover{
    color: #3498db;
    background-color: rgba(255, 255, 255, 0.1);
  }

  .nav-link.active{
    color: white;
    background-color: rgba(255, 255, 255, 0.1);
  }

  .nav-link.active::after {
    content: '';
    position: absolute;
    bottom: -2px;
    left: 50%;
    transform: translateX(-50%);
    width: 80%;
    height: 2px;
    background-color: 3498db;
  }
    .main-content{
      flex: 1;
      padding: 40px 0;
    }

    .container{
      max-width: 1200;
      margin: 0 auto;
      padding: 0 20px;
    }

    .footer {
      background-color: #34495e;
      color: #ecf0f1;
      padding: 20px 0;
      margin-top: auto;
    }

    .footer .container{
      text-align: center;
    }

    .footer p {
      margin: 0;
      font-size: 14px;
    }

    .page-enter-active, .page-leave-active {
      transition: all 0.3s ease;
    }

    .page-enter-from {
      opacity: 0;
      transform: translateY(10px);
    }

    .page-leave-to {
      opacity: 0;
      transform: translateY(-10px);
    }
    
</style>

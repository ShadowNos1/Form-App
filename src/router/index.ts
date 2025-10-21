import { createRouter, createWebHistory } from 'vue-router';
import FormA from '@/components/FormA.vue';
import FormB from '@/components/FormB.vue';
import SuccessPage from '@/components/SuccessPage.vue';

//Карта маршрута

const router = createRouter({
  history: createWebHistory(),
  routes: [
    //Список путей
    {
      path: '/form/a',
      name: 'FormA',
      component: FormA
    },
    {
      path: '/form/b',
      name: 'FormB',
      component: FormB
    },
    {
      path: '/success',
      name: 'Success',
      component: SuccessPage
    },
    {
      path: '/',
      redirect: '/form/a'
    },
  ],
});

export default router;
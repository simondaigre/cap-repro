import { createRouter, createWebHistory } from '@ionic/vue-router';
import { RouteRecordRaw } from 'vue-router';

import TabsPage from '@/views/TabsPage.vue';

const routes: Array<RouteRecordRaw> = [
  {
    path: '/',
    redirect: '/map',
  },
  {
    path: '/',
    component: TabsPage,
    children: [
      {
        path: '/map',
        component: () => import('@/views/LocationMapPage.vue'),
      },
      {
        path: '/new',
        component: () => import('@/views/LocationNewPage.vue'),
      },
      {
        path: '/list',
        component: () => import('@/views/LocationListPage.vue'),
      },
      {
        path: '/game',
        component: () => import('@/views/GameListPage.vue'),
      },
      {
        path: '/profile',
        component: () => import('@/views/ProfilePage.vue'),
      },
    ],
  },
];

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
});

export default router;

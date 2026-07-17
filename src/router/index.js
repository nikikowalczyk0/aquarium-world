import { createRouter, createWebHistory } from 'vue-router'

import HomeView from '../views/HomeView.vue'
import ZonesView from '../views/ZonesView.vue'
import FaqView from '../views/FaqView.vue'
import ContactView from '../views/ContactView.vue'
import NotFoundView from '../views/NotFoundView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),

  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
      meta: {
        title: 'Home | Aquarium World',
      },
    },
    {
      path: '/zones',
      name: 'zones',
      component: ZonesView,
      meta: {
        title: 'Zones | Aquarium World',
      },
    },
    {
      path: '/faq',
      name: 'faq',
      component: FaqView,
      meta: {
        title: 'FAQ | Aquarium World',
      },
    },
    {
      path: '/contact',
      name: 'contact',
      component: ContactView,
      meta: {
        title: 'Contact | Aquarium World',
      },
    },
    {
      path: '/:pathMatch(.*)*',
      name: 'not-found',
      component: NotFoundView,
      meta: {
        title: 'Page Not Found | Aquarium World',
      },
    },
  ],

  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    }

    if (to.hash) {
      let scrollOffset = 220

      if (window.innerWidth <= 700) {
        scrollOffset = 70
      } else if (window.innerWidth <= 900) {
        scrollOffset = 140
      }

      return {
        el: to.hash,
        top: scrollOffset,
        behavior: 'smooth',
      }
    }

    return {
      top: 0,
    }
  },
})
router.afterEach((to) => {
  document.title = to.meta.title || 'Aquarium World'
})
export default router

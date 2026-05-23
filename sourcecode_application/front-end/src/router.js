import Vue from 'vue'
import Router from 'vue-router'
import ResponseList from './views/List.vue'
import ResponseAdd from './views/Add.vue'
import ResponseEdit from './views/Edit.vue'
import Detail from './views/Detail.vue'

Vue.use(Router)

export default new Router({
  mode: 'history', 
  routes: [
    { path: '/', component: ResponseList },
    { path: '/add', component: ResponseAdd },
    { path: '/edit/:id', component: ResponseEdit },
    { path: '/detail/:id', component: Detail },
    { path: '/lookup', name: 'lookup', component: () => import('./views/TestPage.vue')
}
]
})
const routes = [
  {
    path: '/',
    component: () => import('layouts/PublicLayout.vue'),
    children: [
      { path: '', name: 'home',component: () => import('pages/IndexPage.vue') },
      { path: 'login', name: 'login',component: () => import('pages/LoginPage.vue') },

    ],
  },
  {
    path: '/', // Vue Router 4 allows this as long as children don't conflict
    component: () => import('layouts/MainLayout.vue'),
    children: [
      { path: '/produtos', name: 'produtos', component: () => import('pages/ProdutosPage.vue') },
      { path: '/receitas', name: 'receitas', component: () => import('pages/ReceitasPage.vue') },
      { path: '/dashboard', name: 'dashboard', component: () => import('pages/DashBoard.vue') },
      { path: '/orcamento', name: 'orcamento', component: () => import('pages/OrcamentoPage.vue') },
      { path: '/insumos', name: 'insumos', component: () => import('pages/InsumosPage.vue') },
    ],
  },

  // Always leave this as last one,
  // but you can also remove it
  {
    path: '/:catchAll(.*)*',
    component: () => import('pages/ErrorNotFound.vue'),
  },
]

export default routes

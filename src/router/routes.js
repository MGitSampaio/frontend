const routes = [
  {
    path: '/',
    component: () => import('layouts/MainLayout.vue'),
    children: [
      { path: '', component: () => import('pages/IndexPage.vue') },
      { path: 'insumos', component: () => import('pages/InsumosPage.vue') },
      { path: 'produtos', component: () => import('pages/ProdutosPage.vue') },
      { path: 'receitas', component: () => import('pages/ReceitasPage.vue') },
      { path: 'dashboard', component: () => import('pages/DashBoard.vue') },
      { path: 'orcamento', component: () => import('pages/OrcamentoPage.vue') }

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

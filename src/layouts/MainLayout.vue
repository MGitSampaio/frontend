<template>
  <q-layout view="lHh Lpr lFf">
    <q-header elevated>
      <q-toolbar>
        <q-btn flat dense round icon="menu" aria-label="Menu" @click="toggleLeftDrawer" />

        <q-toolbar-title> Donace </q-toolbar-title>


      </q-toolbar>
    </q-header>

    <q-drawer v-model="leftDrawerOpen" show-if-above bordered>
<q-list>

  <q-item clickable v-ripple to="/" active-class="text-gold">
    <q-item-section avatar>
      <q-icon name="home" color="primary" />
    </q-item-section>
    <q-item-section>Home</q-item-section>
  </q-item>

  <q-item clickable v-ripple to="/dashboard" active-class="text-gold">
    <q-item-section avatar>
      <q-icon name="analytics" color="primary" />
    </q-item-section>
    <q-item-section>Dashboard</q-item-section>
  </q-item>

  <q-item clickable v-ripple to="/insumos" active-class="text-gold">
    <q-item-section avatar>
      <q-icon name="inventory_2" color="primary" />
    </q-item-section>
    <q-item-section>Insumos</q-item-section>
  </q-item>

  <q-item clickable v-ripple to="/produtos" active-class="text-gold">
    <q-item-section avatar>
      <q-icon name="bakery_dining" color="primary" />
    </q-item-section>
    <q-item-section>Produtos</q-item-section>
  </q-item>

  <q-item clickable v-ripple to="/receitas" active-class="text-gold">
    <q-item-section avatar>
      <q-icon name="menu_book" color="primary" />
    </q-item-section>
    <q-item-section>Fichas Técnicas</q-item-section>
  </q-item>

  <q-item clickable v-ripple to="/orcamento" active-class="text-gold">
    <q-item-section avatar>
      <q-icon name="calculate" color="primary" />
    </q-item-section>
    <q-item-section>Orçamento</q-item-section>
  </q-item>

</q-list>
    </q-drawer>

    <q-page-container>
      <router-view />
    </q-page-container>
  </q-layout>
</template>

<script setup>
import { ref } from 'vue'




const leftDrawerOpen = ref(false)

function toggleLeftDrawer() {
  leftDrawerOpen.value = !leftDrawerOpen.value
}
</script>

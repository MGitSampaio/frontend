<template>
  <q-page padding>
    <div class="row items-center q-mb-md text-primary">
      <q-icon name="shopping_bag" size="md" class="q-mr-sm" />
      <div class="text-h5">Catálogo de Produtos</div>
      <q-space />
      <q-btn color="primary" icon="add" label="Novo Produto" @click="abrirModal" />
    </div>

    <q-table
      :rows="produtos"
      :columns="columns"
      row-key="id"
      flat bordered
      :loading="loading"
    >
      <template v-slot:body-cell-mao_obra="props">
        <q-td :props="props" class="text-weight-bold">
          R$ {{ props.value.toFixed(2) }}
        </q-td>
      </template>

      <template v-slot:body-cell-acoes="props">
        <q-td :props="props">
          <q-btn flat round color="grey" icon="edit" size="sm" />
          <q-btn flat round color="negative" icon="delete" size="sm" @click="excluir(props.row.id)" />
        </q-td>
      </template>
    </q-table>

    <q-dialog v-model="modalAberto" persistent>
      <q-card style="min-width: 350px">
        <q-card-section>
          <div class="text-h6">Cadastrar Produto</div>
        </q-card-section>

        <q-card-section class="q-gutter-md">
          <q-input outlined v-model="form.nome" label="Nome do Produto (Ex: Bolo de Chocolate)" />
          <q-input
            outlined v-model.number="form.mao_obra"
            type="number" label="Custo de Mão de Obra"
            prefix="R$"
          />
          <q-input
            outlined v-model="form.fazer"
            type="textarea" label="Modo de Preparo / Instruções"
          />
        </q-card-section>

        <q-card-actions align="right">
          <q-btn flat label="Cancelar" v-close-popup />
          <q-btn label="Salvar Produto" color="primary" @click="salvar" :loading="salvando" />
        </q-card-actions>
      </q-card>
    </q-dialog>
  </q-page>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { supabase } from 'boot/supabase'
import { useQuasar } from 'quasar'

const $q = useQuasar()
const produtos = ref([])
const loading = ref(false)
const modalAberto = ref(false)
const salvando = ref(false)

const form = ref({ nome: '', mao_obra: 0, fazer: '' })

const columns = [
  { name: 'id', label: 'ID', field: 'id', align: 'left' },
  { name: 'nome', label: 'Nome do Produto', field: 'nome', align: 'left', sortable: true },
  { name: 'mao_obra', label: 'Mão de Obra', field: 'mao_obra', align: 'right', sortable: true },
  { name: 'fazer', label: 'Modo de Fazer', field: 'fazer', align: 'left' },
  { name: 'acoes', label: 'Ações', align: 'center' }
]

const carregarProdutos = async () => {
  loading.value = true
  try {
    const { data } = await supabase.from('produtos').select('*')
    produtos.value = data || []
  } catch (e) {
    $q.notify({ type: 'negative', message: e })
  } finally {
    loading.value = false
  }
}

const abrirModal = () => {
  form.value = { nome: '', mao_obra: 0, fazer: '' }
  modalAberto.value = true
}

const salvar = async () => {
  if (!form.value.nome) return
  salvando.value = true
  try {
    await supabase.from('produtos').insert([form.value])
    $q.notify({ type: 'positive', message: 'Produto cadastrado!' })
    modalAberto.value = false
    carregarProdutos()
  } catch (e) {
    $q.notify({ type: 'negative', message: e })
  } finally {
    salvando.value = false
  }
}

const excluir = async (id) => {
  try {
    loading.value = true
    await supabase.from('produtos').delete().eq('id', id)
    $q.notify({ type: 'positive', message: 'Produto excluído!' })
    carregarProdutos()
  } catch (e) {
    $q.notify({ type: 'negative', message: e.message || e })
  } finally {
    loading.value = false
  }
}

onMounted(carregarProdutos)
</script>

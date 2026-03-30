<template>
  <q-page padding>
    <div class="row items-center q-mb-md">
      <div class="text-h5">Cadastro de Insumos</div>
      <q-space />
      <q-btn color="primary" icon="add" label="Novo Insumo" @click="abrirModal" />
    </div>

    <q-table
      :rows="insumos"
      :columns="columns"
      row-key="id"
      flat bordered
      :loading="loading"
      :rows-per-page-options="[15]"
    >
      <template v-slot:body-cell-preco="props">
        <q-td :props="props">
          R$ {{ props.value.toFixed(2) }}
        </q-td>
      </template>
    </q-table>

    <q-dialog v-model="modalAberto" persistent>
      <q-card style="min-width: 400px">
        <q-card-section class="row items-center">
          <div class="text-h6">Adicionar Novo Insumo</div>
          <q-space />
          <q-btn icon="close" flat round dense v-close-popup />
        </q-card-section>

        <q-card-section class="q-gutter-md">
          <q-input outlined v-model="form.nome" label="Nome do Insumo" autofocus />

          <div class="row q-col-gutter-sm">
            <q-select
              outlined v-model="form.unidade_medida"
              :options="['kg', 'g', 'L', 'ml', 'un']"
              label="Unidade" class="col-6"
            />
            <q-input
              outlined v-model.number="form.preco_unitario"
              type="number" label="Preço Unitário" class="col-6"
              prefix="R$"
            />
          </div>
        </q-card-section>

        <q-card-actions align="right">
          <q-btn flat label="Cancelar" color="primary" v-close-popup />
          <q-btn label="Salvar Insumo" color="primary" @click="salvar" :loading="salvando" />
        </q-card-actions>
      </q-card>
    </q-dialog>
  </q-page>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { api } from 'boot/axios'
import { useQuasar } from 'quasar'

const $q = useQuasar()
const insumos = ref([])
const loading = ref(false)
const modalAberto = ref(false)
const salvando = ref(false)

const form = ref({
  nome: '',
  unidade_medida: 'kg',
  preco_unitario: 0
})

const columns = [
  { name: 'id', label: 'ID', field: 'id', align: 'left', sortable: true },
  { name: 'nome', label: 'Nome', field: 'nome', align: 'left', sortable: true },
  { name: 'unidade', label: 'Unidade', field: 'unidade_medida', align: 'center' },
  { name: 'preco', label: 'Preço/Unidade', field: 'preco_unitario', align: 'right' }
]

const carregarInsumos = async () => {
  loading.value = true
  try {
    const { data } = await api.get('/insumos')
    insumos.value = data
  } catch (e) {
    $q.notify({ type: 'negative', message: e })
  } finally {
    loading.value = false
  }
}

const abrirModal = () => {
  form.value = { nome: '', unidade_medida: 'kg', preco_unitario: 0 }
  modalAberto.value = true
}

const salvar = async () => {
  if (!form.value.nome) return

  salvando.value = true
  try {
    await api.post('/insumos', form.value)
    $q.notify({ type: 'positive', message: 'Insumo salvo com sucesso!' })
    modalAberto.value = false
    carregarInsumos()
  } catch (e) {
    $q.notify({ type: 'negative', message: e })
  } finally {
    salvando.value = false
  }
}
onMounted(carregarInsumos)

</script>

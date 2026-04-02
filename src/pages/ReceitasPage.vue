<template>
  <q-page padding>
    <div class="text-h5 q-mb-md">Ficha Técnica / Receitas</div>

    <div class="row q-col-gutter-md">
      <div class="col-12 col-md-4">
        <q-card flat bordered>
          <q-card-section class="q-gutter-y-md">
            <div class="text-subtitle1 text-weight-bold">1. Selecione o Produto</div>
            <q-select
              outlined
              v-model="produtoSelecionado"
              :options="produtosOptions"
              label="Produto Final"
              option-label="nome"
              emit-value
              map-options
              @update:model-value="carregarIngredientesDaReceita"
            />

            <q-separator q-my-md />

            <div class="text-subtitle1 text-weight-bold">2. Adicionar Ingrediente</div>
            <q-select
              outlined
              v-model="novoIngrediente.insumo_id"
              :options="insumosOptions"
              label="Insumo"
              option-label="nome"
              option-value="id"
              emit-value
              map-options
              :disable="!produtoSelecionado"
            />

            <q-input
              outlined
              v-model.number="novoIngrediente.quantidade"
              type="number"
              label="Quantidade"
              :suffix="unidadeMedidaSelecionada"
              :disable="!novoIngrediente.insumo_id"
            />

            <q-btn
              color="primary"
              label="Adicionar à Receita"
              class="full-width"
              icon="add_circle"
              @click="adicionarIngrediente"
              :disable="!novoIngrediente.quantidade"
            />
          </q-card-section>
        </q-card>
      </div>

      <div class="col-12 col-md-8">
        <q-table
          title="Ingredientes da Receita"
          :rows="ingredientesDaReceita"
          :columns="columns"
          row-key="id"
          flat
          bordered
          :rows-per-page-options="[10]"
          no-data-label="Selecione um produto para ver os ingredientes"
        >
          <template v-slot:body-cell-acoes="props">
            <q-td :props="props">
              <q-btn
                flat
                round
                color="negative"
                icon="delete"
                size="sm"
                @click="removerIngrediente(props.row.id)"
              />
            </q-td>
          </template>
        </q-table>
      </div>
    </div>
  </q-page>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import { supabase } from 'boot/supabase'
import { useQuasar } from 'quasar'

const $q = useQuasar()

// Estados
const produtosOptions = ref([])
const insumosOptions = ref([])
const ingredientesDaReceita = ref([])
const produtoSelecionado = ref(null)
const novoIngrediente = ref({ insumo_id: null, quantidade: 0 })

// Colunas da Tabela
const columns = [
  { name: 'insumo', label: 'Ingrediente', field: 'insumo_nome', align: 'left' },
  { name: 'quantidade', label: 'Qtd', field: 'quantidade', align: 'center' },
  { name: 'unidade', label: 'Unid.', field: 'unidade_medida', align: 'left' },
  { name: 'acoes', label: 'Ações', align: 'center' },
]

// Computed para mostrar a unidade de medida do insumo selecionado
const unidadeMedidaSelecionada = computed(() => {
  const insumo = insumosOptions.value.find((i) => i.id === novoIngrediente.value.insumo_id)
  return insumo ? insumo.medida : ''
})

// Carregar listas iniciais
const init = async () => {
  const { data: prods } = await supabase.from('produtos').select('*')
  const { data: insu } = await supabase.from('insumos').select('*')
  produtosOptions.value = prods || []
  insumosOptions.value = insu || []
}

// Buscar ingredientes de um produto específico
const carregarIngredientesDaReceita = async () => {
  if (!produtoSelecionado.value) return
  const { data, error } = await supabase
    .from('receitas')
    .select(
      `
      id,
      quantidade,
      insumo:insumos (nome, medida)
    `,
    )
    .eq('produto_id', produtoSelecionado.value.id)

  if (error) return

  ingredientesDaReceita.value = data.map((item) => ({
    id: item.id,
    insumo_nome: item.insumo.nome,
    quantidade: item.quantidade,
    unidade_medida: item.insumo.medida,
  }))
}

const adicionarIngrediente = async () => {
  try {
    const payload = {
      produto_id: produtoSelecionado.value.id,
      insumo_id: novoIngrediente.value.insumo_id,
      quantidade: novoIngrediente.value.quantidade,
    }
    const { error } = await supabase.from('receitas').insert([payload])
    if (error) throw error

    $q.notify({ type: 'positive', message: 'Adicionado!' })
    novoIngrediente.value = { insumo_id: null, quantidade: 0 }
    carregarIngredientesDaReceita()
  } catch (e) {
    $q.notify({ type: 'negative', message: e })
  }
}

const removerIngrediente = async (id) => {
  const { error } = await supabase.from('receitas').delete().eq('id', id)
  if (!error) {
    $q.notify({ type: 'positive', message: 'Removido com sucesso' })
    carregarIngredientesDaReceita()
  }
}

onMounted(init)
</script>

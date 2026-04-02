<template>
  <q-page padding class="bg-grey-1">
    <q-card flat bordered class="q-mb-md no-print">
      <q-card-section class="row q-col-gutter-md items-center">
        <div class="col-12 col-md-5">
          <q-select
            outlined
            v-model="produtoSelecionado"
            :options="produtosOptions"
            option-label="nome"
            label="Selecione o Produto para Orçar"
            color="primary"
          />
        </div>
        <div class="col-12 col-md-3">
          <q-input
            outlined
            v-model.number="quantidadeDesejada"
            type="number"
            label="Quantidade de Bolos/Doces"
            min="1"
          />
        </div>
        <div class="col-12 col-md-4">
          <q-btn
            color="primary"
            icon="calculate"
            label="Gerar Relatório"
            class="full-width"
            size="lg"
            @click="gerarOrcamento"
            :disable="!produtoSelecionado"
          />
        </div>
      </q-card-section>
    </q-card>

    <q-card v-if="itensOrcamento.length > 0" flat bordered class="print-content shadow-1">
      <q-card-section class="bg-emerald text-white row items-center">
        <div class="text-h6 font-serif">Relatório de Produção - Donace</div>
        <q-space />
        <q-btn flat icon="print" label="Imprimir" @click="imprimir" class="no-print" />
      </q-card-section>

      <q-card-section>
        <div class="row justify-between q-mb-md">
          <div>
            <div class="text-subtitle2 text-grey-7">PRODUTO:</div>
            <div class="text-h5 text-weight-bold color-emerald">{{ produtoSelecionado.nome }}</div>
          </div>
          <div class="text-right">
            <div class="text-subtitle2 text-grey-7">VOLUME DE PRODUÇÃO:</div>
            <div class="text-h5 text-weight-bold">{{ quantidadeDesejada }} unidades</div>
          </div>
        </div>

        <q-separator q-my-md />

        <q-table
          :rows="itensOrcamento"
          :columns="columns"
          row-key="insumo"
          flat
          hide-bottom
          binary-state-sort
          :pagination="{ rowsPerPage: 0 }"
        >
          <template v-slot:body-cell-custo="props">
            <q-td :props="props"> R$ {{ props.value.toFixed(2) }} </q-td>
          </template>
        </q-table>

        <div class="row justify-end q-mt-lg">
          <div class="col-12 col-md-4 bg-emerald text-white q-pa-md rounded-borders shadow-2">
            <div class="row justify-between items-center">
              <span class="text-h6">CUSTO TOTAL:</span>
              <span class="text-h4 text-weight-bold text-gold">R$ {{ totalCusto.toFixed(2) }}</span>
            </div>
          </div>
        </div>
      </q-card-section>
    </q-card>
  </q-page>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import { supabase } from 'boot/supabase'

const produtosOptions = ref([])
const produtoSelecionado = ref(null)
const quantidadeDesejada = ref(1)
const itensOrcamento = ref([])

const columns = [
  { name: 'insumo', label: 'Material/Insumo', field: 'insumo', align: 'left' },
  {
    name: 'necessario',
    label: 'Qtd Necessária',
    field: 'qtd_total_necessaria',
    align: 'center',
    format: (val, row) => `${val.toFixed(3)} ${row.unidade_medida}`,
  },
  { name: 'custo', label: 'Custo Estimado', field: 'custo_proporcional', align: 'right' },
]

const totalCusto = computed(() => {
  return itensOrcamento.value.reduce((acc, item) => acc + item.custo_proporcional, 0)
})

const gerarOrcamento = async () => {
  const { data, error } = await supabase
    .from('receitas')
    .select('quantidade, insumo:insumos(nome, medida, valor)')
    .eq('produto_id', produtoSelecionado.value.id)

  if (error || !data) return

  itensOrcamento.value = data.map((item) => {
    const qtdTotal = item.quantidade * quantidadeDesejada.value
    return {
      insumo: item.insumo.nome,
      unidade_medida: item.insumo.medida,
      qtd_total_necessaria: qtdTotal,
      custo_proporcional: qtdTotal * (item.insumo.valor || 0),
    }
  })
}

const imprimir = () => {
  window.print()
}

onMounted(async () => {
  const { data } = await supabase.from('produtos').select('*')
  produtosOptions.value = data || []
})
</script>

<style lang="scss">
// Estilo para a Impressão
@media print {
  .no-print {
    display: none !important;
  }
  .q-page {
    padding: 0 !important;
    background: white !important;
  }
  .print-content {
    border: none !important;
    box-shadow: none !important;
    width: 100%;
  }

  .bg-emerald {
    background: #043927 !important;
    print-color-adjust: exact; /* Propriedade padrão primeiro */
    -webkit-print-color-adjust: exact; /* Propriedade prefixada depois */
  }

  .text-gold {
    color: #d4af37 !important;
    print-color-adjust: exact;
    -webkit-print-color-adjust: exact;
  }
}
.font-serif {
  font-family: 'Playfair Display', serif;
}
</style>

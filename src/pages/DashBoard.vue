<template>
  <q-page padding class="bg-grey-1">
    <div class="row q-col-gutter-md q-mb-xl">
      <div class="col-12 col-sm-4">
        <q-card class="bg-emerald text-white shadow-5">
          <q-card-section>
            <div class="text-overline text-gold">MAIOR MARGEM</div>
            <div class="text-h4 text-weight-bold">{{ topProduto.nome || '---' }}</div>
            <div class="text-subtitle1 text-gold">{{ topProduto.margem }}% de Lucro</div>
          </q-card-section>
        </q-card>
      </div>

      <div class="col-12 col-sm-4">
        <q-card class="bg-white text-dark shadow-2 border-gold">
          <q-card-section>
            <div class="text-overline color-emerald">MÉDIA DE CUSTO</div>
            <div class="text-h4 text-weight-bold">R$ {{ mediaCusto.toFixed(2) }}</div>
            <div class="text-caption text-grey-7">Média por produto cadastrado</div>
          </q-card-section>
        </q-card>
      </div>

      <div class="col-12 col-sm-4">
        <q-card class="bg-white text-dark shadow-2">
          <q-card-section>
            <div class="text-overline color-emerald">ITENS NO CATÁLOGO</div>
            <div class="text-h4 text-weight-bold">{{ produtos.length }}</div>
            <div class="text-caption text-grey-7">Produtos com receita ativa</div>
          </q-card-section>
        </q-card>
      </div>
    </div>

    <q-table
      title="Análise de Lucratividade por Produto"
      :rows="produtos"
      :columns="columns"
      row-key="produto"
      flat
      bordered
      class="shadow-2"
      :rows-per-page-options="[12]"
    >
      <template v-slot:body-cell-margem="props">
        <q-td :props="props">
          <q-linear-progress
            :value="props.value / 100"
            :color="props.value > 50 ? 'positive' : 'warning'"
            size="20px"
            class="rounded-borders"
          >
            <div class="absolute-full flex flex-center">
              <q-badge
                color="white"
                :text-color="props.value > 50 ? 'positive' : 'warning'"
                :label="props.value + '%'"
              />
            </div>
          </q-linear-progress>
        </q-td>
      </template>
    </q-table>
  </q-page>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import { supabase } from 'boot/supabase'

const produtos = ref([])

const columns = [
  { name: 'produto', label: 'Produto', field: 'produto', align: 'left', sortable: true },
  {
    name: 'venda',
    label: 'Preço Venda',
    field: 'preco_venda',
    format: (v) => `R$ ${v.toFixed(2)}`,
  },
  {
    name: 'custo',
    label: 'Custo Insumos',
    field: 'custo_total',
    format: (v) => `R$ ${v.toFixed(2)}`,
  },
  { name: 'lucro', label: 'Lucro Real', field: 'lucro_bruto', format: (v) => `R$ ${v.toFixed(2)}` },
  {
    name: 'margem',
    label: 'Margem %',
    field: 'margem_porcentagem',
    align: 'center',
    sortable: true,
  },
]

// Lógica para os Cards
const topProduto = computed(() => {
  if (produtos.value.length === 0) return {}
  const top = [...produtos.value].sort((a, b) => b.margem_porcentagem - a.margem_porcentagem)[0]
  return { nome: top.produto, margem: top.margem_porcentagem }
})

const mediaCusto = computed(() => {
  if (produtos.value.length === 0) return 0
  const total = produtos.value.reduce((acc, curr) => acc + curr.custo_total, 0)
  return total / produtos.value.length
})

onMounted(async () => {
  const { data: prods } = await supabase.from('produtos').select('*')
  const { data: ings } = await supabase
    .from('ingredientes')
    .select('produto_id, quantidade, insumo:insumos(preco)')

  if (!prods) return

  produtos.value = prods.map((p) => {
    const custoTotal = (ings || [])
      .filter((i) => i.produto_id === p.id)
      .reduce((acc, curr) => acc + curr.quantidade * (curr.insumo?.preco || 0), 0)

    const precoVenda = p.preco_venda || 0
    const lucroBruto = precoVenda - custoTotal
    const margem = precoVenda > 0 ? (lucroBruto / precoVenda) * 100 : 0

    return {
      produto: p.nome,
      preco_venda: precoVenda,
      custo_total: custoTotal,
      lucro_bruto: lucroBruto,
      margem_porcentagem: Math.round(margem),
    }
  })
})
</script>

<style lang="scss" scoped>
.bg-emerald {
  background: #5e6048;
}
.text-gold {
  color: #b5bea6;
}
.color-emerald {
  color: #043927;
}
.border-gold {
  border-top: 4px solid #b5bea6;
}
</style>

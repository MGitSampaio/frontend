<template>
  <q-page>
    <section class="hero-section bg-emerald text-white q-pa-xl flex flex-center">
      <div class="container row items-center q-col-gutter-xl">
        <div class="col-12 col-md-6">
          <div class="text-overline text-gold q-mb-sm">CONFEITARIA ARTESANAL</div>
          <h1 class="text-h2 text-weight-bold q-mt-none q-mb-md font-serif">
            Donace: A Arte em cada Camada
          </h1>
          <p class="text-h6 q-mb-lg text-grey-4">
            Transformamos ingredientes selecionados em experiências inesquecíveis. Conheça nossa
            linha exclusiva de bolos gourmet.
          </p>
          <div class="q-gutter-sm">
            <q-btn
              label="Ver Catálogo"
              color="gold"
              text-color="dark"
              size="lg"
              class="q-px-xl text-weight-bold"
            />

          </div>
        </div>

        <div class="col-12 col-md-6 text-center">
          <q-img
            src="~assets\donace_index.png"
            class="rounded-borders shadow-20 hero-image"
            alt="Bolo Donace Verde Esmeralda"
          >
            <div class="absolute-bottom text-subtitle1 text-center bg-transparent">
              <q-badge color="gold" text-color="black" label="Edição Limitada" />
            </div>
          </q-img>
        </div>
      </div>
    </section>

    <section class="q-pa-xl bg-grey-2">
      <div class="text-center q-mb-xl">
        <h2 class="text-h4 font-serif color-emerald">Por que escolher a Donace?</h2>
      </div>

      <div class="row q-col-gutter-lg justify-center">
        <div v-for="feature in features" :key="feature.title" class="col-12 col-sm-4 text-center">
          <q-icon :name="feature.icon" size="80px" color="gold" />
          <div class="text-h6 q-mt-md color-emerald">{{ feature.title }}</div>
          <p class="text-grey-7">{{ feature.desc }}</p>
        </div>
      </div>
    </section>

    <section class="q-pa-xl text-center bg-emerald-dark text-white">
      <h3 class="text-h3 font-serif">Pronta para saborear?</h3>
      <p class="q-mb-xl">Faça sua encomenda personalizada agora mesmo.</p>
      <q-btn outline color="#B5BEA6" label="Fale Conosco no WhatsApp" size="lg" icon="chat" />
    </section>
  </q-page>
</template>

<script setup>
const features = [
  {
    icon: 'auto_awesome',
    title: 'Design Exclusivo',
    desc: 'Cada detalhe é pensado para ser uma obra de arte visual.',
  },
  {
    icon: 'restaurant_menu',
    title: 'Ingredientes Premium',
    desc: 'Usamos apenas o melhor chocolate e frutas frescas.',
  },
  {
    icon: 'favorite',
    title: 'Feito com Amor',
    desc: 'Produção artesanal com foco na perfeição do sabor.',
  },
]
</script>

<style lang="scss">
.bg-emerald {
  background: linear-gradient(135deg, #5e6048 0%, #b5bea6 100%);
}
.bg-emerald-dark {
  background: #5e6048;
}
.text-gold {
  color: #8e3f58;
}
.bg-gold {
  background: #8e3f58;
}
.color-emerald {
  color: #043927;
}
.font-serif {
  font-family: 'Playfair Display', serif;
}
.hero-image {
  border: 4px solid #8e3f58;
  max-width: 500px;
  transform: rotate(2deg);
  transition: transform 0.3s ease;
  &:hover {
    transform: rotate(0deg) scale(1.05);
  }
}
</style>

<template>
  <q-page class="flex flex-center bg-grey-2">
    <q-card class="q-pa-md shadow-2" style="width: 400px; max-width: 90vw">
      <q-card-section class="text-center">
        <div class="text-h5 text-weight-bold color-emerald font-serif">Acesso Donace</div>
        <div class="text-subtitle2 text-grey-7">Entre com suas credenciais</div>
      </q-card-section>

      <q-card-section>
        <q-form @submit.prevent="handleLogin" class="q-gutter-md">
          <q-input
            outlined
            v-model="email"
            label="E-mail"
            type="email"
            required
            lazy-rules
            :rules="[(val) => !!val || 'E-mail é obrigatório']"
          />

          <q-input
            outlined
            v-model="password"
            label="Senha"
            type="password"
            required
            lazy-rules
            :rules="[(val) => !!val || 'Senha é obrigatória']"
          />

          <div>
            <q-btn
              label="Entrar"
              type="submit"
              color="primary"
              class="full-width"
              :loading="loading"
            />
          </div>
        </q-form>
      </q-card-section>

      <q-card-section class="text-center q-pt-none">
        <q-btn flat no-caps label="Esqueceu a senha?" color="grey-7" size="sm" />
      </q-card-section>
    </q-card>
  </q-page>
</template>

<script setup>
import { ref } from 'vue'
import { supabase } from 'boot/supabase'
import { useRouter } from 'vue-router'
import { useQuasar } from 'quasar'

const email = ref('')
const password = ref('')
const loading = ref(false)
const router = useRouter()
const $q = useQuasar()

const handleLogin = async () => {
  try {
    loading.value = true
    const { error } = await supabase.auth.signInWithPassword({
      email: email.value,
      password: password.value,
    })

    if (error) throw error

    $q.notify({ type: 'positive', message: 'Bem-vindo(a)!' })
    router.push('/dashboard')
  } catch (error) {
    $q.notify({ type: 'negative', message: error.message || 'Erro ao fazer login' })
  } finally {
    loading.value = false
  }
}
</script>

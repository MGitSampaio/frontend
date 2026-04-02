import { ref } from 'vue'
import useSupabase from 'boot/supabase'

const user = ref(null)

export default function useAuthUser() {
  const { supabase } = useSupabase()

  //checa se usuario esta logado ou não
  const isLoggedIn = () => {
    return !!user.value
  }

  //Faz login com email e senha
  const login = async ({ email, password }) => {
    const { data, error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) throw error
    user.value = data.user || null
    return data.user
  }

  // Faz o logout do sistema
  const logout = async () => {
    const { error } = await supabase.auth.signOut()
    if (error) throw error
    user.value = null
  }

  //Cadastra um novo usuario
  const register = async ({ email, password, ...meta }) => {
  // Valida se grupo_id foi fornecido


  const trimmedEmail = email.trim().toLowerCase()
  // No Supabase v2, os metadados ficam dentro de 'options: { data: { ... } }'
  const { data, error } = await supabase.auth.signUp({
    email: trimmedEmail,
    password,
    options: {
      data: {
        ...meta,   // Aqui entram 'nome_usuario', 'nome_grupo', 'role', etc.
      }

    },
  })

  if (error) {
    console.log(data, meta)
    console.error('Erro no registro:', error.message)
    throw error
  }

  user.value = data.user || null
  console.log('Registered user:', data.user)
  return data.user
}

  // faz o update do ususario
  const update = async (data) => {
    const { data: userData, error } = await supabase.auth.updateUser(data)
    if (error) throw error
    user.value = userData.user || user.value
    return userData.user
  }

  //envia e-mail para reset da senha
  const sendPasswordRestEmail = async (email) => {
    const { data, error } = await supabase.auth.resetPasswordForEmail(email)
    if (error) throw error
    return data
  }

  // faz reset da senha
  const resetPassword = async (newPassword) => {
    const { data, error } = await supabase.auth.updateUser({
      password: newPassword,
    })
    if (error) throw error
    return data.user
  }

  return {
    user,
    login,
    isLoggedIn,
    logout,
    register,
    update,
    sendPasswordRestEmail,
    resetPassword,
  }
}

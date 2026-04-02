import useSupabase from 'src/boot/supabase'


export default function useSupabaseApi() {
  const { supabase } = useSupabase()


  const listar = async (table) => {

    let query = supabase.from(table).select('*')

    const { data, error } = await query
    if (error) throw error
    return data
  }
  const buscarPorId = async (table, id) => {
    const { data, error } = await supabase.from(table).select('*').eq('id', id).single()
    if (error) throw error
    return data
  }

  const postar = async (table, form) => {
    const { data, error } = await supabase
      .from(table)
      .insert([
        {
          ...form
        },
      ])
      .select()
      .single()
    if (error) throw error
    return data
  }

  const alterar = async (table, form) => {
    const { data, error } = await supabase
      .from(table)
      .update({ ...form})
      .match({ id: form.id })
      .select()
      .single()
    if (error) throw error
    return data
  }

  return {
    listar,
    buscarPorId,
    postar,
    alterar,
  }
}

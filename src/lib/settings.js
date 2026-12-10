import { supabase } from './supabaseClient'

export async function fetchSettings() {
    const { data, error } = await supabase
        .from('site_settings')
        .select('auto_approve_posts, updated_at, updated_by')
        .eq('id', 1)
        .single()
    if (error) throw error
    return data
}

export async function setAutoApprovePosts(enabled, userId) {
    const { data, error } = await supabase
        .from('site_settings')
        .update({
            auto_approve_posts: enabled,
            updated_by: userId,
            updated_at: new Date().toISOString(),
        })
        .eq('id', 1)
        .select()
        .single()
    if (error) throw error
    return data
}
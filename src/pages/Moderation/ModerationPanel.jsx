import { useEffect, useState } from 'react'
import { useAuth } from '../../context/AuthContext'
import { fetchModerationQueue, setPostStatus, clearPostReports, deletePost } from '../../lib/posts'
import { fetchSettings, setAutoApprovePosts } from '../../lib/settings'
import './ModerationPanel.css'

export default function ModerationPanel() {
    const { canModerate, user } = useAuth()
    const [items, setItems] = useState([])
    const [loading, setLoading] = useState(true)
    const [err, setErr] = useState('')

    // NOVO: configuração de aprovação automática
    const [autoApprove, setAutoApprove] = useState(false)
    const [settingsLoading, setSettingsLoading] = useState(true)
    const [settingsSaving, setSettingsSaving] = useState(false)
    const [settingsErr, setSettingsErr] = useState('')

    async function load() {
        setLoading(true); setErr('')
        try { setItems(await fetchModerationQueue()) }
        catch (e) { setErr(e.message) }
        finally { setLoading(false) }
    }

    async function loadSettings() {
        setSettingsLoading(true); setSettingsErr('')
        try {
            const s = await fetchSettings()
            setAutoApprove(Boolean(s.auto_approve_posts))
        } catch (e) {
            setSettingsErr(e.message)
        } finally {
            setSettingsLoading(false)
        }
    }

    useEffect(() => {
        if (!canModerate) return
        load()
        loadSettings()
    }, [canModerate])

    if (!canModerate) {
        return <div className="mod-area"><p>Acesso restrito a moderadores.</p></div>
    }

    async function handleToggleAutoApprove() {
        const next = !autoApprove
        const msg = next
            ? 'Ativar aprovação automática? Todos os novos posts de usuários comuns serão publicados sem passar pela moderação.'
            : 'Desativar aprovação automática? Novos posts de usuários comuns voltarão a ficar pendentes até aprovação.'
        if (!confirm(msg)) return

        setSettingsSaving(true)
        setSettingsErr('')
        try {
            await setAutoApprovePosts(next, user.id)
            setAutoApprove(next)
        } catch (e) {
            setSettingsErr(e.message)
        } finally {
            setSettingsSaving(false)
        }
    }

    async function approve(id) {
        try { await setPostStatus(id, 'aprovado'); await clearPostReports(id); await load() }
        catch (e) { setErr(e.message) }
    }
    async function reject(id) {
        try { await setPostStatus(id, 'rejeitado'); await load() }
        catch (e) { setErr(e.message) }
    }
    async function remove(id) {
        if (!confirm('Excluir definitivamente?')) return
        try { await deletePost(id); await load() }
        catch (e) { setErr(e.message) }
    }

    return (
        <div className="mod-area">
            <h1>Painel de Moderação</h1>

            {/* ===== CONFIGURAÇÃO: APROVAÇÃO AUTOMÁTICA ===== */}
            <section className="mod-settings">
                <h2>Configuração do mural</h2>
                {settingsLoading ? (
                    <p className="mod-settings-status">Carregando configuração…</p>
                ) : (
                    <div className="mod-settings-row">
                        <div className="mod-settings-info">
                            <strong>Aprovação automática de posts</strong>
                            <p>
                                {autoApprove
                                    ? 'Ativada: novos posts de usuários comuns são publicados imediatamente.'
                                    : 'Desativada: novos posts de usuários comuns ficam pendentes até aprovação.'}
                            </p>
                        </div>
                        <button
                            type="button"
                            className={`mod-toggle ${autoApprove ? 'mod-toggle-on' : 'mod-toggle-off'}`}
                            onClick={handleToggleAutoApprove}
                            disabled={settingsSaving}
                            aria-pressed={autoApprove}
                        >
                            {settingsSaving
                                ? 'Salvando…'
                                : autoApprove
                                    ? 'Desativar aprovação automática'
                                    : 'Ativar aprovação automática'}
                        </button>
                    </div>
                )}
                {settingsErr && <p className="mod-err">{settingsErr}</p>}
            </section>

            {/* ===== FILA DE MODERAÇÃO ===== */}
            <h2>Fila de moderação</h2>
            {err && <p className="mod-err">{err}</p>}
            {loading && <p>Carregando fila…</p>}
            {!loading && items.length === 0 && <p>Nenhuma publicação pendente ou denunciada.</p>}

            <ul className="mod-list">
                {items.map(p => (
                    <li key={p.id} className="mod-item">
                        <div className="mod-item-head">
                            <strong>{p.name}</strong>
                            <span className={`mod-badge mod-${p.status}`}>{p.status}</span>
                            <span className="mod-tipo">{p.tipo}</span>
                            {p.reportCount > 0 && <span className="mod-reports">{p.reportCount} denúncia(s)</span>}
                        </div>
                        {p.text && <p className="mod-text">{p.text}</p>}
                        {p.image && <img src={p.image} alt="post" className="mod-img" />}
                        <div className="mod-actions">
                            <button onClick={() => approve(p.id)} className="btn-approve">Aprovar</button>
                            <button onClick={() => reject(p.id)} className="btn-reject">Rejeitar</button>
                            <button onClick={() => remove(p.id)} className="btn-delete">Excluir</button>
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    )
}
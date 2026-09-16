'use client';

import { useCallback, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Layers, Cpu, Loader2, Pencil, Plus, Trash2 } from 'lucide-react';
import { toast } from 'sonner';
import TopBar from '@/components/admin/TopBar';
import FormModal from '@/components/admin/FormModal';
import { createClient } from '@/lib/supabase/client';
import { createSkill, updateSkill, deleteSkill } from '@/lib/actions';
import { DEFAULT_EXPERTISE, SKILL_CATEGORIES, TECH_CATEGORIES } from '@/lib/content/expertise';
import type { Skill } from '@/types';

const initialForm = { name: '', category: 'skill' as Skill['category'], group_name: '', level: 'Advanced' as Skill['level'], sort_order: 0 };

export default function SkillsPage() {
    const router = useRouter();
    const [supabase] = useState(() => createClient());
    const [items, setItems] = useState<Skill[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [migrationNeeded, setMigrationNeeded] = useState(false);
    const [form, setForm] = useState(initialForm);
    const [editingId, setEditingId] = useState<string | null>(null);
    const [open, setOpen] = useState(false);
    const [saving, setSaving] = useState(false);

    const fetchData = useCallback(async () => {
        setError('');
        const schema = await supabase.from('skills').select('group_name').limit(1);
        if (schema.error) {
            if (schema.error.code === '42703' || schema.error.code === 'PGRST204') {
                setMigrationNeeded(true);
                setItems(DEFAULT_EXPERTISE);
            } else setError('Could not load categories. Please try again.');
            setLoading(false);
            return;
        }
        setMigrationNeeded(false);
        const result = await supabase.from('skills').select('*').order('sort_order').order('name');
        if (result.error) setError('Could not load skills and technologies. Please try again.');
        else setItems((result.data ?? []) as Skill[]);
        setLoading(false);
    }, [supabase]);
    useEffect(() => { void fetchData(); }, [fetchData]);

    const edit = (kind: Skill['category'], item?: Skill) => {
        setEditingId(item?.id || null);
        setForm({ name: item?.name || '', category: kind, group_name: item?.group_name || '', level: kind === 'tech' ? null : item?.level || 'Advanced', sort_order: item?.sort_order ?? Math.max(-1, ...items.map(row => row.sort_order)) + 1 });
        setOpen(true);
    };
    const save = async (event: React.FormEvent) => {
        event.preventDefault();
        if (saving) return;
        setSaving(true);
        try {
            const value = { ...form, name: form.name.trim(), group_name: form.group_name.trim() };
            const result = editingId ? await updateSkill(editingId, value) : await createSkill(value);
            if (!result.success) { toast.error(result.error || 'Could not save'); return; }
            toast.success('Saved');
            setOpen(false);
            await fetchData();
            router.refresh();
        } catch { toast.error('Could not save. Please try again.'); }
        finally { setSaving(false); }
    };
    const remove = async (item: Skill) => {
        if (!confirm(`Delete "${item.name}"?`)) return;
        setSaving(true);
        try {
            const result = await deleteSkill(item.id);
            if (!result.success) { toast.error(result.error || 'Could not delete'); return; }
            await fetchData();
            router.refresh();
            toast.success('Deleted');
        } catch { toast.error('Could not delete. Please try again.'); }
        finally { setSaving(false); }
    };

    return <>
        <TopBar title="Skills & Tech Stack" breadcrumb="Admin / Expertise" />
        <div className="p-6 space-y-6">
            {migrationNeeded && <div role="status" className="admin-card text-sm text-text-secondary">The new content is previewed below and on the portfolio. To enable category editing, run <code>migration-skills-categories.sql</code> in your Supabase SQL editor, then <button className="underline text-accent" onClick={() => void fetchData()}>reload categories</button>. Existing unrelated entries are preserved.</div>}
            {error && <div role="alert" className="admin-card">{error} <button className="admin-btn admin-btn-secondary" onClick={() => void fetchData()}>Retry</button></div>}
            {loading ? <div role="status" className="flex gap-3 items-center py-12"><Loader2 className="animate-spin" size={22} />Loading expertise…</div> : !error && <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 items-start">
                {(['skill', 'tech'] as const).map(kind => {
                    const sectionItems = items.filter(item => item.category === kind);
                    const presets = kind === 'skill' ? SKILL_CATEGORIES : TECH_CATEGORIES;
                    const groups = Array.from(new Set([...presets, ...sectionItems.map(item => item.group_name?.trim() || 'Uncategorized')])).filter(group => sectionItems.some(item => (item.group_name?.trim() || 'Uncategorized') === group));
                    const Icon = kind === 'skill' ? Layers : Cpu;
                    return <section key={kind} className="admin-card">
                        <div className="flex flex-wrap items-center gap-3 mb-3"><Icon size={22} className="text-accent" /><h2 className="text-xl font-medium">{kind === 'skill' ? 'Skills' : 'Tech Stack'}</h2><span className="ml-auto text-xs text-text-secondary">{sectionItems.length} entries</span></div>
                        <p className="text-sm text-text-secondary mb-5">{kind === 'skill' ? 'Professional capabilities, grouped by category with clear proficiency levels.' : 'Technologies and tools, grouped by category without proficiency ratings.'}</p>
                        <div className="space-y-3">
                            {groups.map(group => <details key={group} open className="rounded-xl border border-border p-3">
                                <summary className="cursor-pointer min-h-11 font-medium text-sm">{group}</summary>
                                {group === 'Uncategorized' && <p className="text-xs text-text-secondary mb-3">Assign a category to include these legacy entries in the portfolio.</p>}
                                <ul className="divide-y divide-border">{sectionItems.filter(item => (item.group_name?.trim() || 'Uncategorized') === group).map(item => <li key={item.id} className="flex flex-wrap items-center gap-2 py-2">
                                    <div className="min-w-0 flex-1 basis-36"><p className="text-sm break-words">{item.name}</p>{kind === 'skill' && <span className="text-xs text-accent">{item.level}</span>}</div>
                                    <button disabled={saving || migrationNeeded} onClick={() => edit(kind, item)} className="social-icon disabled:opacity-30" aria-label={`Edit ${item.name}`}><Pencil size={16} /></button>
                                    <button disabled={saving || migrationNeeded} onClick={() => void remove(item)} className="social-icon disabled:opacity-30" aria-label={`Delete ${item.name}`}><Trash2 size={16} /></button>
                                </li>)}</ul>
                            </details>)}
                            {!sectionItems.length && <p className="text-sm text-text-secondary py-4">No entries yet.</p>}
                        </div>
                        <button disabled={saving || migrationNeeded} onClick={() => edit(kind)} className="admin-btn admin-btn-secondary mt-5 disabled:opacity-40"><Plus size={16} />Add {kind === 'skill' ? 'skill' : 'technology'}</button>
                    </section>;
                })}
            </div>}
        </div>
        <FormModal open={open} onClose={() => { if (!saving) setOpen(false); }} title={`${editingId ? 'Edit' : 'Add'} ${form.category === 'skill' ? 'skill' : 'technology'}`}>
            <form onSubmit={save} className="space-y-5">
                <div><label className="block text-sm mb-2" htmlFor="expertise-name">Name</label><input id="expertise-name" required maxLength={200} className="admin-input" value={form.name} onChange={event => setForm({ ...form, name: event.target.value })} /></div>
                <div><label className="block text-sm mb-2" htmlFor="expertise-category">Category</label><input id="expertise-category" required maxLength={100} list="expertise-categories" className="admin-input" value={form.group_name} onChange={event => setForm({ ...form, group_name: event.target.value })} placeholder="Choose a category or type a new one" /><datalist id="expertise-categories">{Array.from(new Set([...(form.category === 'skill' ? SKILL_CATEGORIES : TECH_CATEGORIES), ...items.filter(item => item.category === form.category && item.group_name).map(item => item.group_name!)])).map(name => <option key={name} value={name} />)}</datalist></div>
                {form.category === 'skill' && <div><label className="block text-sm mb-2" htmlFor="expertise-level">Proficiency</label><select id="expertise-level" className="admin-input" value={form.level || 'Advanced'} onChange={event => setForm({ ...form, level: event.target.value as Skill['level'] })}>{['Fundamentals', 'Intermediate', 'Advanced', 'Expert', 'Beginner'].map(level => <option key={level}>{level}</option>)}</select></div>}
                <button type="submit" disabled={saving} className="admin-btn admin-btn-primary disabled:opacity-50">{saving && <Loader2 size={16} className="animate-spin" />}Save</button>
            </form>
        </FormModal>
    </>;
}

'use client';

import { useEffect, useState, useCallback } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import TopBar from '@/components/admin/TopBar';
import DataTable, { type Column } from '@/components/admin/DataTable';
import ProjectOrderEditor from '@/components/admin/ProjectOrderEditor';
import FormModal from '@/components/admin/FormModal';
import { createClient } from '@/lib/supabase/client';
import {
    createProject,
    updateProject,
    deleteProject,
    uploadFile,
    createProjectCategory,
    updateProjectCategory,
    deleteProjectCategory,
    toggleProjectHomeVisibility,
} from '@/lib/actions';
import { projectPath } from '@/lib/utils';
import { toast } from 'sonner';
import { Loader2, Plus, Star, Upload, X, Eye, EyeOff, FolderTree, Pencil, Trash2, Check, ExternalLink } from 'lucide-react';
import type { Project, ProjectCategory } from '@/types';

const emptyProject: Omit<Project, 'id' | 'created_at'> = {
    name: '',
    description: '',
    long_description: '',
    tags: [],
    image_url: null,
    github_url: null,
    live_url: null,
    featured: false,
    category_id: null,
    show_on_home: true,
    sort_order: 0,
};

export default function ProjectsPage() {
    const router = useRouter();
    const supabase = createClient();
    const [projects, setProjects] = useState<Project[]>([]);
    const [categories, setCategories] = useState<ProjectCategory[]>([]);
    const [ordering, setOrdering] = useState(false);
    const [loading, setLoading] = useState(true);
    const [modalOpen, setModalOpen] = useState(false);
    const [editing, setEditing] = useState<Project | null>(null);
    const [form, setForm] = useState(emptyProject);
    const [saving, setSaving] = useState(false);
    const [newTag, setNewTag] = useState('');

    // Category management state
    const [newCategory, setNewCategory] = useState('');
    const [addingCategory, setAddingCategory] = useState(false);
    const [editingCategoryId, setEditingCategoryId] = useState<string | null>(null);
    const [editingCategoryName, setEditingCategoryName] = useState('');

    const fetchData = useCallback(async () => {
        const [projectsRes, categoriesRes] = await Promise.all([
            supabase.from('projects').select('*').order('sort_order').order('id'),
            supabase.from('project_categories').select('*').order('sort_order'),
        ]);
        setProjects((projectsRes.data ?? []) as Project[]);
        setCategories((categoriesRes.data ?? []) as ProjectCategory[]);
        setLoading(false);
    }, [supabase]);

    useEffect(() => { fetchData(); }, [fetchData]);

    const categoryName = (id: string | null) =>
        categories.find((c) => c.id === id)?.name ?? '—';

    // ─── Category actions ───

    const handleAddCategory = async () => {
        const name = newCategory.trim();
        if (!name) return;
        setAddingCategory(true);
        const result = await createProjectCategory({ name, sort_order: categories.length });
        if (result.success) {
            toast.success(`Category "${name}" created!`);
            setNewCategory('');
            fetchData();
            router.refresh();
        } else {
            toast.error(result.error || 'Failed to create category');
        }
        setAddingCategory(false);
    };

    const handleRenameCategory = async (cat: ProjectCategory) => {
        const name = editingCategoryName.trim();
        if (!name || name === cat.name) {
            setEditingCategoryId(null);
            return;
        }
        const result = await updateProjectCategory(cat.id, { name, sort_order: cat.sort_order });
        if (result.success) {
            toast.success('Category renamed!');
            fetchData();
            router.refresh();
        } else {
            toast.error(result.error || 'Failed to rename category');
        }
        setEditingCategoryId(null);
    };

    const handleDeleteCategory = async (cat: ProjectCategory) => {
        const count = projects.filter((p) => p.category_id === cat.id).length;
        const warning = count > 0
            ? `Delete "${cat.name}"? ${count} project(s) will become uncategorized.`
            : `Delete "${cat.name}"?`;
        if (!confirm(warning)) return;

        const result = await deleteProjectCategory(cat.id);
        if (result.success) {
            toast.success('Category deleted');
            fetchData();
            router.refresh();
        } else {
            toast.error(result.error || 'Failed to delete category');
        }
    };

    // ─── Project actions ───

    const openCreate = () => {
        setEditing(null);
        setForm({ ...emptyProject, sort_order: Math.max(-1, ...projects.map(project => project.sort_order)) + 1 });
        setModalOpen(true);
    };

    const openEdit = (project: Project) => {
        setEditing(project);
        setForm({
            name: project.name,
            description: project.description,
            long_description: project.long_description,
            tags: project.tags || [],
            image_url: project.image_url,
            github_url: project.github_url,
            live_url: project.live_url,
            featured: project.featured,
            category_id: project.category_id ?? null,
            show_on_home: project.show_on_home ?? true,
            sort_order: project.sort_order,
        });
        setModalOpen(true);
    };

    const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        const formData = new FormData();
        formData.append('file', file);
        formData.append('bucket', 'avatars');
        formData.append('path', 'projects');

        const result = await uploadFile(formData);
        if (result.success && result.url) {
            setForm({ ...form, image_url: result.url });
            toast.success('Image uploaded!');
        } else {
            toast.error(result.error || 'Upload failed');
        }
    };

    const addTag = () => {
        if (!newTag.trim()) return;
        setForm({ ...form, tags: [...form.tags, newTag.trim()] });
        setNewTag('');
    };

    const removeTag = (index: number) => {
        setForm({ ...form, tags: form.tags.filter((_, i) => i !== index) });
    };

    const handleSave = async () => {
        setSaving(true);
        const result = editing
            ? await updateProject(editing.id, form)
            : await createProject(form);

        if (result.success) {
            toast.success(editing ? 'Project updated!' : 'Project created!');
            setModalOpen(false);
            fetchData();
            router.refresh();
        } else {
            toast.error(result.error || 'Failed to save');
        }
        setSaving(false);
    };

    const handleDelete = async (project: Project) => {
        if (!confirm(`Delete "${project.name}"?`)) return;
        const result = await deleteProject(project.id);
        if (result.success) {
            toast.success('Project deleted');
            setProjects(projects.filter((p) => p.id !== project.id));
            router.refresh();
        } else {
            toast.error(result.error || 'Failed to delete');
        }
    };

    const handleToggleHome = async (project: Project) => {
        const next = !project.show_on_home;
        // Optimistic update
        setProjects(projects.map((p) => p.id === project.id ? { ...p, show_on_home: next } : p));
        const result = await toggleProjectHomeVisibility(project.id, next);
        if (result.success) {
            toast.success(next ? 'Shown on homepage' : 'Hidden from homepage');
            router.refresh();
        } else {
            setProjects(projects.map((p) => p.id === project.id ? { ...p, show_on_home: !next } : p));
            toast.error(result.error || 'Failed to update visibility');
        }
    };

    const columns: Column<Project>[] = [
        {
            key: 'name',
            label: 'Name',
            render: (p) => (
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-bg-elevated overflow-hidden shrink-0">
                        {p.image_url ? (
                            <img src={p.image_url} alt={p.name} className="w-full h-full object-cover" />
                        ) : (
                            <div className="w-full h-full flex items-center justify-center text-xs text-accent/30 font-display">
                                {p.name[0]}
                            </div>
                        )}
                    </div>
                    <span className="font-medium">{p.name}</span>
                </div>
            ),
        },
        {
            key: 'category',
            label: 'Category',
            render: (p) => (
                <span className={`px-2 py-0.5 text-[11px] rounded-full font-mono ${p.category_id
                        ? 'bg-[#7b61ff]/10 text-[#a08dff] border border-[#7b61ff]/25'
                        : 'text-text-secondary'
                    }`}>
                    {categoryName(p.category_id)}
                </span>
            ),
        },
        {
            key: 'tags',
            label: 'Tags',
            render: (p) => (
                <div className="flex flex-wrap gap-1">
                    {(p.tags || []).slice(0, 3).map((tag) => (
                        <span key={tag} className="px-1.5 py-0.5 text-[10px] rounded bg-accent/10 text-accent/70 font-mono">
                            {tag}
                        </span>
                    ))}
                    {(p.tags || []).length > 3 && (
                        <span className="text-[10px] text-text-secondary">+{p.tags.length - 3}</span>
                    )}
                </div>
            ),
        },
        {
            key: 'featured',
            label: 'Featured',
            render: (p) => p.featured ? <Star size={14} className="text-accent fill-accent" /> : null,
        },
        {
            key: 'show_on_home',
            label: 'Homepage',
            render: (p) => (
                <button
                    onClick={() => handleToggleHome(p)}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] rounded-full border transition-colors ${p.show_on_home
                            ? 'bg-green-500/10 text-green-400 border-green-500/25 hover:bg-green-500/20'
                            : 'bg-bg-elevated text-text-secondary border-border hover:text-text-primary'
                        }`}
                    title={p.show_on_home ? 'Click to hide from homepage' : 'Click to show on homepage'}
                >
                    {p.show_on_home ? <Eye size={12} /> : <EyeOff size={12} />}
                    {p.show_on_home ? 'Visible' : 'Hidden'}
                </button>
            ),
        },
        {
            key: 'page',
            label: 'Page',
            render: (p) => (
                <Link
                    href={projectPath(p)}
                    target="_blank"
                    className="inline-flex min-h-11 items-center gap-1.5 text-xs text-text-secondary hover:text-accent transition-colors"
                    aria-label={`View the page for ${p.name}`}
                >
                    <ExternalLink size={12} />
                    View
                </Link>
            ),
        },
    ];

    return (
        <>
            <TopBar
                title="Projects"
                breadcrumb="Admin / Projects"
                action={
                    <button onClick={openCreate} disabled={ordering} className="admin-btn admin-btn-primary">
                        <Plus size={14} />
                        Add Project
                    </button>
                }
            />

            <div className="p-6 space-y-6">
                {loading ? (
                    <div className="flex items-center justify-center h-64">
                        <Loader2 className="animate-spin text-accent" size={24} />
                    </div>
                ) : (
                    <>
                        {/* Categories manager */}
                        <div className="admin-card">
                            <div className="flex items-center gap-2 mb-4">
                                <FolderTree size={16} className="text-accent" />
                                <h3 className="text-sm font-medium text-text-primary">Project Sections</h3>
                                <span className="text-xs text-text-secondary">
                                    — group projects into sections (Games, Web, IA, Data, ...)
                                </span>
                            </div>

                            <div className="flex flex-wrap items-center gap-2 mb-4">
                                {categories.map((cat) => {
                                    const count = projects.filter((p) => p.category_id === cat.id).length;
                                    const isEditing = editingCategoryId === cat.id;
                                    return (
                                        <div
                                            key={cat.id}
                                            className="group inline-flex items-center gap-1.5 pl-3 pr-1.5 py-1.5 rounded-full bg-bg-elevated border border-border text-sm"
                                        >
                                            {isEditing ? (
                                                <>
                                                    <input
                                                        autoFocus
                                                        value={editingCategoryName}
                                                        onChange={(e) => setEditingCategoryName(e.target.value)}
                                                        onKeyDown={(e) => {
                                                            if (e.key === 'Enter') handleRenameCategory(cat);
                                                            if (e.key === 'Escape') setEditingCategoryId(null);
                                                        }}
                                                        className="bg-transparent outline-none text-text-primary w-24 text-sm"
                                                    />
                                                    <button
                                                        onClick={() => handleRenameCategory(cat)}
                                                        className="p-1 rounded-full hover:bg-accent/10 text-accent"
                                                        aria-label="Save category name"
                                                    >
                                                        <Check size={12} />
                                                    </button>
                                                </>
                                            ) : (
                                                <>
                                                    <span className="text-text-primary">{cat.name}</span>
                                                    <span className="text-[10px] text-text-secondary font-mono">
                                                        {count}
                                                    </span>
                                                    <button
                                                        onClick={() => {
                                                            setEditingCategoryId(cat.id);
                                                            setEditingCategoryName(cat.name);
                                                        }}
                                                        className="p-1 rounded-full opacity-0 group-hover:opacity-100 hover:bg-accent/10 text-text-secondary hover:text-accent transition-all"
                                                        aria-label={`Rename ${cat.name}`}
                                                    >
                                                        <Pencil size={11} />
                                                    </button>
                                                    <button
                                                        onClick={() => handleDeleteCategory(cat)}
                                                        className="p-1 rounded-full opacity-0 group-hover:opacity-100 hover:bg-red-500/10 text-text-secondary hover:text-red-400 transition-all"
                                                        aria-label={`Delete ${cat.name}`}
                                                    >
                                                        <Trash2 size={11} />
                                                    </button>
                                                </>
                                            )}
                                        </div>
                                    );
                                })}
                                {categories.length === 0 && (
                                    <span className="text-xs text-text-secondary">No sections yet — add your first one below.</span>
                                )}
                            </div>

                            <div className="flex gap-2 max-w-sm">
                                <input
                                    type="text"
                                    value={newCategory}
                                    onChange={(e) => setNewCategory(e.target.value)}
                                    onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddCategory())}
                                    className="admin-input flex-1"
                                    placeholder="New section name (e.g. Games)"
                                />
                                <button
                                    onClick={handleAddCategory}
                                    disabled={addingCategory || !newCategory.trim()}
                                    className="admin-btn admin-btn-primary disabled:opacity-50"
                                >
                                    {addingCategory ? <Loader2 size={14} className="animate-spin" /> : <Plus size={14} />}
                                    Add
                                </button>
                            </div>
                        </div>

                        {/* Projects table */}
                        <div className="admin-card">
                            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                                <h2 className="text-base font-medium">{ordering ? 'Reorder projects' : 'Your projects'}</h2>
                                {!ordering && <button type="button" disabled={projects.length < 2} onClick={() => setOrdering(true)} className="admin-btn admin-btn-secondary disabled:opacity-50">Reorder projects</button>}
                            </div>
                            {ordering ? <ProjectOrderEditor projects={projects} onClose={() => { setOrdering(false); void fetchData(); }} onSaved={async () => { await fetchData(); router.refresh(); }} /> : <DataTable columns={columns} data={projects} onEdit={openEdit} onDelete={handleDelete} />}
                        </div>
                    </>
                )}
            </div>

            {/* Form Modal */}
            <FormModal
                open={modalOpen}
                onClose={() => setModalOpen(false)}
                title={editing ? 'Edit Project' : 'New Project'}
            >
                <div className="space-y-4">
                    <div>
                        <label className="block text-xs text-text-secondary mb-1">Name *</label>
                        <input
                            type="text"
                            value={form.name}
                            onChange={(e) => setForm({ ...form, name: e.target.value })}
                            className="admin-input"
                        />
                    </div>

                    {/* Category */}
                    <div>
                        <label className="block text-xs text-text-secondary mb-1">Section</label>
                        <select
                            value={form.category_id ?? ''}
                            onChange={(e) => setForm({ ...form, category_id: e.target.value || null })}
                            className="admin-input"
                        >
                            <option value="">— No section —</option>
                            {categories.map((cat) => (
                                <option key={cat.id} value={cat.id}>{cat.name}</option>
                            ))}
                        </select>
                    </div>

                    <div>
                        <label className="block text-xs text-text-secondary mb-1">Short description (project cards and page intro)</label>
                        <textarea
                            rows={3}
                            value={form.description || ''}
                            onChange={(e) => setForm({ ...form, description: e.target.value })}
                            className="admin-input resize-none"
                        />
                    </div>

                    <div>
                        <label className="block text-xs text-text-secondary mb-1">Full details (project page)</label>
                        <textarea
                            rows={12}
                            value={form.long_description || ''}
                            onChange={(e) => setForm({ ...form, long_description: e.target.value })}
                            className="admin-input resize-y"
                        />
                        <p className="mt-1 text-xs text-text-secondary">
                            Formatting: **bold**, # Heading, - list item. Leave a blank line between paragraphs.
                        </p>
                    </div>

                    {/* Tags */}
                    <div>
                        <label className="block text-xs text-text-secondary mb-1">Tags</label>
                        <div className="flex flex-wrap gap-1.5 mb-2">
                            {form.tags.map((tag, i) => (
                                <span key={i} className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-accent/10 text-accent text-xs">
                                    {tag}
                                    <button onClick={() => removeTag(i)}><X size={10} /></button>
                                </span>
                            ))}
                        </div>
                        <div className="flex gap-2">
                            <input
                                type="text"
                                value={newTag}
                                onChange={(e) => setNewTag(e.target.value)}
                                onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addTag())}
                                className="admin-input flex-1"
                                placeholder="Add tag..."
                            />
                            <button onClick={addTag} className="admin-btn admin-btn-secondary"><Plus size={14} /></button>
                        </div>
                    </div>

                    {/* Image */}
                    <div>
                        <label className="block text-xs text-text-secondary mb-1">Image</label>
                        {form.image_url && (
                            <div className="w-full h-32 rounded-lg overflow-hidden mb-2 bg-bg-elevated">
                                <img src={form.image_url} alt="Preview" className="w-full h-full object-cover" />
                            </div>
                        )}
                        <label className="admin-btn admin-btn-secondary cursor-pointer">
                            <Upload size={14} />
                            Upload Image
                            <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
                        </label>
                    </div>

                    {/* URLs */}
                    <div>
                        <label className="block text-xs text-text-secondary mb-1">GitHub URL</label>
                        <input
                            type="url"
                            value={form.github_url || ''}
                            onChange={(e) => setForm({ ...form, github_url: e.target.value })}
                            className="admin-input"
                        />
                    </div>
                    <div>
                        <label className="block text-xs text-text-secondary mb-1">Live URL</label>
                        <input
                            type="url"
                            value={form.live_url || ''}
                            onChange={(e) => setForm({ ...form, live_url: e.target.value })}
                            className="admin-input"
                        />
                    </div>

                    {/* Featured + Homepage + Sort */}
                    <div className="flex flex-wrap items-center gap-6">
                        <label className="flex items-center gap-2 text-sm text-text-secondary cursor-pointer">
                            <input
                                type="checkbox"
                                checked={form.featured}
                                onChange={(e) => setForm({ ...form, featured: e.target.checked })}
                                className="w-4 h-4 accent-[var(--accent)]"
                            />
                            Featured
                        </label>
                        <label className="flex items-center gap-2 text-sm text-text-secondary cursor-pointer">
                            <input
                                type="checkbox"
                                checked={form.show_on_home}
                                onChange={(e) => setForm({ ...form, show_on_home: e.target.checked })}
                                className="w-4 h-4 accent-[var(--accent)]"
                            />
                            Show on homepage
                        </label>
                        <div className="flex-1 min-w-[100px]">
                            <label className="block text-xs text-text-secondary mb-1">Sort Order</label>
                            <input
                                type="number"
                                value={form.sort_order}
                                onChange={(e) => setForm({ ...form, sort_order: parseInt(e.target.value) || 0 })}
                                className="admin-input w-20"
                            />
                        </div>
                    </div>

                    <div className="flex gap-2 pt-4">
                        <button onClick={handleSave} disabled={saving} className="admin-btn admin-btn-primary flex-1">
                            {saving ? <Loader2 size={14} className="animate-spin" /> : null}
                            {saving ? 'Saving...' : editing ? 'Update' : 'Create'}
                        </button>
                        <button onClick={() => setModalOpen(false)} className="admin-btn admin-btn-secondary">
                            Cancel
                        </button>
                    </div>
                </div>
            </FormModal>
        </>
    );
}

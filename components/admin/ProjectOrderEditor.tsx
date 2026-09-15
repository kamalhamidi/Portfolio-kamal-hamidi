'use client';

import { useRef, useState } from 'react';
import { Reorder, useDragControls } from 'framer-motion';
import { ArrowDown, ArrowUp, GripVertical, Loader2, Save } from 'lucide-react';
import { toast } from 'sonner';
import { reorderProjects } from '@/lib/actions';
import type { Project } from '@/types';

function ProjectOrderRow({ project, index, count, disabled, move }: {
    project: Project;
    index: number;
    count: number;
    disabled: boolean;
    move: (from: number, to: number) => void;
}) {
    const controls = useDragControls();
    return (
        <Reorder.Item value={project} dragListener={false} dragControls={controls}
            className="relative flex items-center gap-3 rounded-xl border border-border bg-bg-secondary p-3"
            whileDrag={{ scale: 1.02, zIndex: 10, boxShadow: '0 12px 30px rgba(0,0,0,.35)' }}>
            <button type="button" disabled={disabled} onPointerDown={event => { if (!disabled) controls.start(event); }}
                onKeyDown={event => {
                    if (event.key === 'ArrowUp' || event.key === 'ArrowDown') {
                        event.preventDefault();
                        move(index, index + (event.key === 'ArrowUp' ? -1 : 1));
                    }
                }}
                style={{ touchAction: 'none' }}
                className="social-icon cursor-grab active:cursor-grabbing disabled:opacity-40"
                aria-label={`Move ${project.name}, position ${index + 1} of ${count}`}
                aria-describedby="project-order-instructions">
                <GripVertical size={20} />
            </button>
            <span className="w-6 shrink-0 text-center text-xs font-mono text-text-secondary">{index + 1}</span>
            <div className="min-w-0 flex-1">
                <p className="break-words text-sm font-medium">{project.name}</p>
                <p className="text-xs text-text-secondary">{project.show_on_home ? 'Visible on homepage' : 'Hidden from homepage'}{project.featured ? ' · Featured' : ''}</p>
            </div>
            <div className="flex shrink-0 flex-col sm:flex-row gap-1">
                <button type="button" className="social-icon disabled:opacity-30" disabled={disabled || index === 0} onClick={() => move(index, index - 1)} aria-label={`Move ${project.name} up`}><ArrowUp size={16} /></button>
                <button type="button" className="social-icon disabled:opacity-30" disabled={disabled || index === count - 1} onClick={() => move(index, index + 1)} aria-label={`Move ${project.name} down`}><ArrowDown size={16} /></button>
            </div>
        </Reorder.Item>
    );
}

export default function ProjectOrderEditor({ projects, onClose, onSaved }: {
    projects: Project[];
    onClose: () => void;
    onSaved: () => Promise<void>;
}) {
    const [ordered, setOrdered] = useState(projects);
    const [saving, setSaving] = useState(false);
    const savingRef = useRef(false);
    const [announcement, setAnnouncement] = useState('');
    const changed = ordered.some((project, index) => project.id !== projects[index]?.id);

    const move = (from: number, to: number) => {
        if (savingRef.current || to < 0 || to >= ordered.length) return;
        const next = [...ordered];
        const [project] = next.splice(from, 1);
        next.splice(to, 0, project);
        setOrdered(next);
        setAnnouncement(`${project.name} moved to position ${to + 1} of ${next.length}.`);
    };

    const save = async () => {
        if (savingRef.current || !changed) return;
        savingRef.current = true;
        setSaving(true);
        try {
            const result = await reorderProjects(ordered.map(project => project.id));
            if (!result.success) {
                toast.error(result.error || 'Could not save the order. Please try again.');
                return;
            }
            await onSaved();
            toast.success('Project order saved');
            onClose();
        } catch {
            toast.error('Could not confirm the saved order. Please try saving again.');
        } finally {
            savingRef.current = false;
            setSaving(false);
        }
    };

    return <div aria-busy={saving}>
        <p id="project-order-instructions" className="mb-2 text-sm text-text-secondary">Drag the grip to reorder projects, or use the arrow buttons. With the grip focused, use the up and down arrow keys.</p>
        <p className="mb-5 text-xs text-text-secondary">The featured spotlight stays above the project grid. Save to apply this order to the grid and category views.</p>
        <Reorder.Group axis="y" values={ordered} onReorder={next => {
            if (!savingRef.current) { setOrdered(next); setAnnouncement('Project order changed. Save to apply.'); }
        }} className="space-y-2" aria-label="Project order">
            {ordered.map((project, index) => <ProjectOrderRow key={project.id} project={project} index={index} count={ordered.length} disabled={saving} move={move} />)}
        </Reorder.Group>
        <p role="status" aria-live="polite" className="mt-4 text-sm text-text-secondary">{saving ? 'Saving project order…' : changed ? 'You have unsaved order changes.' : 'Drag a project to change its position.'}<span className="sr-only"> {announcement}</span></p>
        <div className="sticky bottom-0 mt-4 flex flex-wrap gap-3 border-t border-border bg-bg-secondary py-4">
            <button type="button" onClick={save} disabled={saving || !changed} className="admin-btn admin-btn-primary disabled:opacity-50">{saving ? <Loader2 size={16} className="animate-spin" /> : <Save size={16} />}Save order</button>
            <button type="button" onClick={onClose} disabled={saving} className="admin-btn admin-btn-secondary disabled:opacity-50">Cancel</button>
        </div>
    </div>;
}

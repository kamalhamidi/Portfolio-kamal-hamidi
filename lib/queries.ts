import { DEFAULT_EXPERTISE } from '@/lib/content/expertise';
import { createClient } from '@/lib/supabase/server';
import type { Profile, Project, ProjectCategory, Experience, Certification, Skill } from '@/types';

export async function getProfile(): Promise<Profile | null> {
    const supabase = createClient();
    const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .limit(1)
        .single();

    if (error) {
        console.error('Error fetching profile:', error.message);
        return null;
    }

    return data as Profile;
}

export async function getProjects(options?: { homeOnly?: boolean }): Promise<Project[]> {
    const supabase = createClient();
    let query = supabase
        .from('projects')
        .select('*')
        .order('sort_order', { ascending: true })
        .order('id', { ascending: true });

    if (options?.homeOnly) {
        query = query.eq('show_on_home', true);
    }

    const { data, error } = await query;

    if (error) {
        console.error('Error fetching projects:', error.message);
        return [];
    }

    return (data ?? []) as Project[];
}

export async function getProjectCategories(): Promise<ProjectCategory[]> {
    const supabase = createClient();
    const { data, error } = await supabase
        .from('project_categories')
        .select('*')
        .order('sort_order', { ascending: true });

    if (error) {
        console.error('Error fetching project categories:', error.message);
        return [];
    }

    return (data ?? []) as ProjectCategory[];
}

export async function getProject(id: string): Promise<Project | null> {
    const supabase = createClient();
    const { data, error } = await supabase
        .from('projects')
        .select('*')
        .eq('id', id)
        .single();

    if (error) {
        console.error('Error fetching project:', error.message);
        return null;
    }

    return data as Project;
}

export async function getExperience(): Promise<Experience[]> {
    const supabase = createClient();
    const { data, error } = await supabase
        .from('experience')
        .select('*')
        .order('start_date', { ascending: false });

    if (error) {
        console.error('Error fetching experience:', error.message);
        return [];
    }

    return (data ?? []) as Experience[];
}

export async function getCertifications(): Promise<Certification[]> {
    const supabase = createClient();
    const { data, error } = await supabase
        .from('certifications')
        .select('*')
        .order('sort_order', { ascending: true });

    if (error) {
        console.error('Error fetching certifications:', error.message);
        return [];
    }

    return (data ?? []) as Certification[];
}

export async function getSkills(): Promise<Skill[]> {
    const supabase = createClient();
    const { data, error } = await supabase
        .from('skills')
        .select('*')
        .order('category', { ascending: true })
        .order('sort_order', { ascending: true });

    if (error) {
        console.error('Error fetching skills:', error.message);
        return DEFAULT_EXPERTISE;
    }

    // Old, ungrouped entries stay available in admin without mixing into the new sections.
    const rows = (data ?? []) as Skill[];
    if (!rows.length || !Object.prototype.hasOwnProperty.call(rows[0], 'group_name')) return DEFAULT_EXPERTISE;
    return rows.filter(row => row.group_name?.trim());
}

export async function getDashboardStats() {
    const supabase = createClient();

    const [projects, experience, certifications, skills] = await Promise.all([
        supabase.from('projects').select('id', { count: 'exact', head: true }),
        supabase.from('experience').select('id', { count: 'exact', head: true }),
        supabase.from('certifications').select('id', { count: 'exact', head: true }),
        supabase.from('skills').select('id', { count: 'exact', head: true }),
    ]);

    return {
        projectsCount: projects.count ?? 0,
        experienceCount: experience.count ?? 0,
        certificationsCount: certifications.count ?? 0,
        skillsCount: skills.count ?? 0,
    };
}

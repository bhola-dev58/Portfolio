import { useQuery } from '@tanstack/react-query';
import {
    INITIAL_PROJECTS,
    INITIAL_EXPERIENCES,
    INITIAL_SKILLS,
    INITIAL_CERTIFICATIONS,
    INITIAL_EDUCATION,
    INITIAL_PROFILE,
    Project,
    Experience,
    SkillCategory,
    Certification,
    Education,
    ProfileData,
} from './initialData';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// Token management
const getToken = (): string | null => localStorage.getItem('admin_token');
const setToken = (token: string) => localStorage.setItem('admin_token', token);
const removeToken = () => localStorage.removeItem('admin_token');

// Auth headers
const authHeaders = (): HeadersInit => {
    const token = getToken();
    const headers: HeadersInit = { 'Content-Type': 'application/json' };
    if (token) {
        headers['Authorization'] = `Bearer ${token}`;
    }
    return headers;
};

const DEFAULT_GET_TIMEOUT_MS = 3500;

// Generic fetch wrapper with fail-fast timeout on public GET requests
async function apiFetch<T>(endpoint: string, options?: RequestInit): Promise<{ data: T | null; error: string | null }> {
    const method = (options?.method || 'GET').toUpperCase();
    const controller = !options?.signal && method === 'GET' ? new AbortController() : null;
    const timeoutId = controller
        ? setTimeout(() => controller.abort(), DEFAULT_GET_TIMEOUT_MS)
        : null;

    try {
        const res = await fetch(`${API_BASE}${endpoint}`, {
            headers: authHeaders(),
            ...options,
            signal: options?.signal ?? controller?.signal,
        });
        const json = await res.json();
        if (!res.ok) {
            return { data: null, error: json.error || 'Something went wrong' };
        }
        return { data: json.data ?? json, error: null };
    } catch (err: any) {
        return { data: null, error: err?.name === 'AbortError' ? 'Request timed out' : (err.message || 'Network error') };
    } finally {
        if (timeoutId !== null) clearTimeout(timeoutId);
    }
}

// ============ AUTH ============
export const auth = {
    signInWithPassword: async ({ email, password }: { email: string; password: string }) => {
        const res = await fetch(`${API_BASE}/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password }),
        });
        const json = await res.json();
        if (!res.ok) {
            return { data: null, error: { message: json.error } };
        }
        // Store token
        setToken(json.session.token);
        return { data: { session: json.session }, error: null };
    },

    signOut: async () => {
        removeToken();
        return { error: null };
    },

    getSession: async () => {
        const token = getToken();
        if (!token) return { data: { session: null } };
        try {
            const res = await fetch(`${API_BASE}/auth/session`, {
                headers: { 'Authorization': `Bearer ${token}` },
            });
            const json = await res.json();
            return { data: { session: json.session } };
        } catch {
            return { data: { session: null } };
        }
    },

    onAuthStateChange: (callback: (event: string, session: any) => void) => {
        // Check current auth state
        const token = getToken();
        callback(token ? 'SIGNED_IN' : 'SIGNED_OUT', token ? { token } : null);
        
        // Listen for storage changes (cross-tab sync)
        const handler = (e: StorageEvent) => {
            if (e.key === 'admin_token') {
                callback(e.newValue ? 'SIGNED_IN' : 'SIGNED_OUT', e.newValue ? { token: e.newValue } : null);
            }
        };
        window.addEventListener('storage', handler);
        return {
            data: {
                subscription: {
                    unsubscribe: () => window.removeEventListener('storage', handler),
                },
            },
        };
    },
};

// ============ PROFILE ============
export const profile = {
    get: () => apiFetch('/profile'),
    update: (id: string, data: any) => apiFetch(`/profile/${id}`, {
        method: 'PUT',
        body: JSON.stringify(data),
    }),
};

// ============ PROJECTS ============
export const projects = {
    getAll: () => apiFetch('/projects'),
    getBySlug: (slug: string) => apiFetch(`/projects/${slug}`),
    getAdminAll: () => apiFetch('/projects/admin/all'),
    create: (data: any) => apiFetch('/projects', {
        method: 'POST',
        body: JSON.stringify(data),
    }),
    update: (id: string, data: any) => apiFetch(`/projects/${id}`, {
        method: 'PUT',
        body: JSON.stringify(data),
    }),
    delete: (id: string) => apiFetch(`/projects/${id}`, { method: 'DELETE' }),
    togglePublish: (id: string, status: string) => apiFetch(`/projects/${id}/publish`, {
        method: 'PATCH',
        body: JSON.stringify({ status }),
    }),
    toggleFeatured: (id: string, featured: boolean) => apiFetch(`/projects/${id}/featured`, {
        method: 'PATCH',
        body: JSON.stringify({ featured }),
    }),
    reorder: (items: { id: string; displayOrder: number }[]) => apiFetch('/projects/reorder', {
        method: 'POST',
        body: JSON.stringify({ items }),
    }),
    uploadImage: (image: string, fileName?: string, mimeType?: string) => apiFetch('/upload', {
        method: 'POST',
        body: JSON.stringify({ image, fileName, mimeType }),
    }),
};

// ============ EXPERIENCES ============
export const experiences = {
    getAll: () => apiFetch('/experiences'),
    create: (data: any) => apiFetch('/experiences', {
        method: 'POST',
        body: JSON.stringify(data),
    }),
    update: (id: string, data: any) => apiFetch(`/experiences/${id}`, {
        method: 'PUT',
        body: JSON.stringify(data),
    }),
    delete: (id: string) => apiFetch(`/experiences/${id}`, { method: 'DELETE' }),
};

// ============ SKILLS ============
export const skills = {
    getAll: () => apiFetch('/skills'),
    create: (data: any) => apiFetch('/skills', {
        method: 'POST',
        body: JSON.stringify(data),
    }),
    update: (id: string, data: any) => apiFetch(`/skills/${id}`, {
        method: 'PUT',
        body: JSON.stringify(data),
    }),
    delete: (id: string) => apiFetch(`/skills/${id}`, { method: 'DELETE' }),
};

// ============ CERTIFICATIONS ============
export const certifications = {
    getAll: () => apiFetch('/certifications'),
    create: (data: any) => apiFetch('/certifications', {
        method: 'POST',
        body: JSON.stringify(data),
    }),
    update: (id: string, data: any) => apiFetch(`/certifications/${id}`, {
        method: 'PUT',
        body: JSON.stringify(data),
    }),
    delete: (id: string) => apiFetch(`/certifications/${id}`, { method: 'DELETE' }),
};

// ============ EDUCATION ============
export const education = {
    getAll: () => apiFetch('/education'),
    create: (data: any) => apiFetch('/education', {
        method: 'POST',
        body: JSON.stringify(data),
    }),
    update: (id: string, data: any) => apiFetch(`/education/${id}`, {
        method: 'PUT',
        body: JSON.stringify(data),
    }),
    delete: (id: string) => apiFetch(`/education/${id}`, { method: 'DELETE' }),
};

// ============ MESSAGES ============
export const messages = {
    getAll: () => apiFetch('/messages'),
    create: (data: any) => apiFetch('/messages', {
        method: 'POST',
        body: JSON.stringify(data),
    }),
    delete: (id: string) => apiFetch(`/messages/${id}`, { method: 'DELETE' }),
};

// ============ REACT QUERY HOOKS WITH INSTANT STATIC FALLBACKS ============
function hydrateProjectAssets(project: Project): Project {
    const matched = INITIAL_PROJECTS.find(
        (init) =>
            (project.slug && init.slug === project.slug) ||
            (project.id && init.id === project.id)
    );
    const hasPlaceholderImage =
        !project.image || project.image.includes('images.unsplash.com');

    if (matched) {
        return {
            ...matched,
            ...project,
            image: hasPlaceholderImage && matched.image ? matched.image : project.image,
        };
    }

    return project;
}

export function useProjects() {
    return useQuery<Project[]>({
        queryKey: ['projects'],
        queryFn: async () => {
            const { data, error } = await projects.getAll();
            if (error || !data || !Array.isArray(data) || data.length === 0) {
                return INITIAL_PROJECTS;
            }
            const hydrated = (data as Project[]).map(hydrateProjectAssets);
            const missingStatic = INITIAL_PROJECTS.filter(
                (init) => !hydrated.some((p) => (p.slug && p.slug === init.slug) || (p.id && p.id === init.id))
            );
            return [...hydrated, ...missingStatic].sort(
                (a, b) => (a.displayOrder ?? 99) - (b.displayOrder ?? 99)
            );
        },
        initialData: INITIAL_PROJECTS,
        staleTime: 1000 * 60 * 10,
    });
}

export function useProjectBySlug(slug?: string) {
    return useQuery<Project | null>({
        queryKey: ['project', slug],
        queryFn: async () => {
            if (!slug) return null;
            const { data, error } = await projects.getBySlug(slug);
            if (error || !data) {
                // Fallback search in INITIAL_PROJECTS by slug or id
                const found = INITIAL_PROJECTS.find(p => p.slug === slug || p.id === slug);
                return found || null;
            }
            return hydrateProjectAssets(data as Project);
        },
        initialData: () => {
            if (!slug) return undefined;
            return INITIAL_PROJECTS.find(p => p.slug === slug || p.id === slug);
        },
        enabled: Boolean(slug),
        staleTime: 1000 * 60 * 10,
    });
}

export function useAdminProjects() {
    return useQuery<Project[]>({
        queryKey: ['admin-projects'],
        queryFn: async () => {
            const { data, error } = await projects.getAdminAll();
            if (error || !data || !Array.isArray(data)) {
                return INITIAL_PROJECTS;
            }
            return (data as Project[]).map(hydrateProjectAssets);
        },
    });
}

export function useExperiences() {
    return useQuery<Experience[]>({
        queryKey: ['experiences'],
        queryFn: async () => {
            const { data, error } = await experiences.getAll();
            if (error || !data || !Array.isArray(data) || data.length === 0) {
                return INITIAL_EXPERIENCES;
            }
            return data as Experience[];
        },
        initialData: INITIAL_EXPERIENCES,
        staleTime: 1000 * 60 * 10,
    });
}

export function useSkills() {
    return useQuery<SkillCategory[]>({
        queryKey: ['skills'],
        queryFn: async () => {
            const { data, error } = await skills.getAll();
            if (error || !data || !Array.isArray(data) || data.length === 0) {
                return INITIAL_SKILLS;
            }
            const fetched = data as SkillCategory[];
            const hasLegacyTaxonomy = fetched.some(
                (c) =>
                    c.category === 'Frameworks & Libraries' ||
                    c.category === 'Tools & Platforms'
            );
            if (hasLegacyTaxonomy) {
                return INITIAL_SKILLS;
            }
            return fetched;
        },
        initialData: INITIAL_SKILLS,
        staleTime: 1000 * 60 * 10,
    });
}

function hydrateCertificationAssets(cert: Certification): Certification {
    const normalize = (val: string) => val.toLowerCase().replace(/[^a-z0-9]/g, '');
    const n = normalize(cert.name || '');

    const matched = INITIAL_CERTIFICATIONS.find((init) => {
        const initN = normalize(init.name);
        if (initN === n) return true;
        if (n.includes('aws') && initN.includes('aws')) return true;
        if (n.includes('react') && initN.includes('react')) return true;
        if (n.includes('javascript') && initN.includes('javascript')) return true;
        if (n.includes('fullstackwebdevelopment') && initN.includes('fullstackwebdevelopment')) return true;
        if (n.includes('programming') && n.includes('java') && initN.includes('java')) return true;
        if (n.includes('linux') && initN.includes('linux')) return true;
        if (n.includes('techsaksham') && initN.includes('techsaksham')) return true;
        if (n.includes('machinelearning') && initN.includes('machinelearning')) return true;
        if (n.includes('azure') && initN.includes('azure')) return true;
        if (n.includes('flipkart') && initN.includes('flipkart')) return true;
        return false;
    });

    const isPlaceholderUrl = !cert.url || cert.url === '#' || cert.url.includes('verify.onwingspan.com');

    if (matched) {
        return {
            ...cert,
            url: isPlaceholderUrl ? matched.url : cert.url,
            thumbnail: cert.thumbnail || matched.thumbnail,
            verifyUrl:
                cert.verifyUrl ||
                matched.verifyUrl ||
                (cert.url?.includes('verify.onwingspan.com') ? cert.url : undefined),
        };
    }

    return cert;
}

export function useCertifications() {
    return useQuery<Certification[]>({
        queryKey: ['certifications'],
        queryFn: async () => {
            const { data, error } = await certifications.getAll();
            if (error || !data || !Array.isArray(data) || data.length === 0) {
                return INITIAL_CERTIFICATIONS;
            }
            return (data as Certification[]).map(hydrateCertificationAssets);
        },
        initialData: INITIAL_CERTIFICATIONS,
        staleTime: 1000 * 60 * 10,
    });
}

export function useProfile() {
    return useQuery<ProfileData>({
        queryKey: ['profile'],
        queryFn: async () => {
            const { data, error } = await profile.get();
            if (error || !data) {
                return INITIAL_PROFILE;
            }
            return data as ProfileData;
        },
        initialData: INITIAL_PROFILE,
        staleTime: 1000 * 60 * 10,
    });
}

export function useEducation() {
    return useQuery<Education[]>({
        queryKey: ['education'],
        queryFn: async () => {
            const { data, error } = await education.getAll();
            if (error || !data || !Array.isArray(data) || data.length === 0) {
                return INITIAL_EDUCATION;
            }
            return data as Education[];
        },
        initialData: INITIAL_EDUCATION,
        staleTime: 1000 * 60 * 10,
    });
}



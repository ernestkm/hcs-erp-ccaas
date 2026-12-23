import { PaginatedData, ModalState, AuthContext } from '@/types/common';



export interface Lead {
    id: number;
    name: string;
    email: any;
    subject: string;
    user_id?: number;
    pipeline_id?: number;
    stage_id?: number;
    sources?: string[] | string;
    products?: string[] | string;
    notes?: string;
    labels?: string;
    order?: number;
    phone?: string;
    is_active: boolean;
    is_converted?: number;
    date?: string;
    creator_id?: number;
    created_at: string;
    additional_images?: string[] | string;
    stage?: any;
    pipeline?: any;
    user?: any;
    user_leads?: any[];
    tasks?: any[];
    emails?: any[];
    discussions?: any[];
    calls?: any[];
    activities?: any[];
    files?: any[];
    description?: string;
}

export interface LeadFormData {
    subject?: string;
    user_id?: string;
    name?: string;
    email?: string;
    phone?: string;
    date?: string;
    pipeline_id?: string;
    stage_id?: string;
    sources?: string[];
    products?: string[];
    notes?: string;
}

export interface CreateLeadFormData {
    subject: string;
    user_id: string;
    name: string;
    email: string;
    phone: string;
    date: string;
}

export interface EditLeadFormData {
    subject: string;
    user_id: string;
    name: string;
    email: string;
    phone: string;
    date: string;
    pipeline_id: string;
    stage_id: string;
    sources: string[];
    products: string[];
    notes: string;
}

export interface LeadFilters {
    name: string;
    email: string;
    subject: string;
    is_active: string;
    user_id: string;
    pipeline_id: string;
    stage_id: string;
    date_range: string;
}

export type PaginatedLeads = PaginatedData<Lead>;
export type LeadModalState = ModalState<Lead>;

export interface LeadStage {
    id: number;
    name: string;
    pipeline_id?: number;
    [key: string]: unknown;
}

export interface LeadPipeline {
    id: number;
    name: string;
    [key: string]: unknown;
}

export interface LeadLookup {
    id: number;
    name: string;
    [key: string]: unknown;
}

export interface LeadsIndexProps {
    leads: PaginatedLeads;
    auth: AuthContext;
    users: LeadLookup[];
    stages: LeadStage[];
    pipelines: LeadPipeline[];
    labels: LeadLookup[];
    sources: LeadLookup[];
    products: LeadLookup[];
    currentPipelineId?: number | null;
    [key: string]: unknown;
}

export interface CreateLeadProps {
    onSuccess: () => void;
}

export interface EditLeadProps {
    lead: Lead;
    onSuccess: () => void;
}

export interface LeadShowProps {
    lead: Lead;
    [key: string]: unknown;
}

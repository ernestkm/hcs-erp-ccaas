import { PaginatedData, ModalState, AuthContext, CreateProps } from '@/types/common';

export interface Pipeline {
    id: number;
    name: string;
}

export interface DealStage {
    id: number;
    name: string;
    order: number;
    pipeline_id?: number;
    pipeline?: Pipeline;
    created_at: string;
}

export interface DealStageFormData {
    name: string;
    order: string;
    pipeline_id: string;
}

export interface CreateDealStageProps extends CreateProps {
    pipelines: any[];
    defaultPipelineId?: number;
}

export interface EditDealStageProps {
    dealstage: DealStage;
    onSuccess: () => void;
    pipelines: any[];
}

export type PaginatedDealStages = PaginatedData<DealStage>;
export type DealStageModalState = ModalState<DealStage>;

export interface DealStagesIndexProps {
    dealstages: PaginatedDealStages;
    auth: AuthContext;
    pipelines: any[];
    [key: string]: unknown;
}
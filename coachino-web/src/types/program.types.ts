export type ProgramType = 'WORKOUT' | 'DIET' | string;

export type ProgramStatus = 'ACTIVE' | 'ARCHIVED' | 'DRAFT' | string;

export interface ProgramItem {
    id?: string;
    name: string;
    sets?: string;
    reps?: string;
    restSeconds?: number;
    calories?: number;
    macros?: string;
    notes?: string;
    videoUrl?: string;
}

export interface ProgramDay {
    id?: string;
    dayNumber: number;
    title: string;
    items: ProgramItem[];
}

export interface ProgramCoachInfo {
    id: string;
    fullName: string | null;
    avatarUrl?: string | null;
    slug?: string | null;
    brandLogoUrl?: string | null;
}

export interface Program {
    id: string;
    coachId?: string;
    clientId?: string | null;
    title: string;
    type: ProgramType;
    isTemplate?: boolean;
    status?: ProgramStatus;
    description?: string | null;
    days: ProgramDay[];
    coach?: ProgramCoachInfo | null;
    client?: {
        id: string;
        fullName: string | null;
        phone: string;
        avatarUrl?: string | null;
    } | null;
    createdAt: string;
    updatedAt: string;
}

export interface CreateProgramDto {
    clientId?: string;
    title: string;
    type: 'WORKOUT' | 'DIET';
    isTemplate?: boolean;
    description?: string;
    days: Array<{
        dayNumber: number;
        title: string;
        items: Array<{
            name: string;
            sets?: string;
            reps?: string;
            restSeconds?: number;
            calories?: number;
            macros?: string;
            notes?: string;
            videoUrl?: string;
        }>;
    }>;
}

export interface UpdateProgramDto {
    title?: string;
    type?: 'WORKOUT' | 'DIET';
    description?: string;
    days?: CreateProgramDto['days'];
    status?: 'ACTIVE' | 'ARCHIVED';
}

export interface GenerateAiProgramDraftDto {
    clientId: string;
    type: 'WORKOUT' | 'DIET';
    daysCount: number;
    coachPrompt: string;
}

export interface AssignProgramTemplateDto {
    clientId: string;
    customTitle?: string;
}

export interface GetProgramTemplatesParams {
    type?: 'WORKOUT' | 'DIET';
}
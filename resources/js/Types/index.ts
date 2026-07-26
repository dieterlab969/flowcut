// ── State Machine ─────────────────────────────────────────────────────────────

export type ProjectState =
    | 'DRAFT'
    | 'SCRIPT_READY'
    | 'GEN_IMAGE_DAY_1'
    | 'GEN_IMAGE_DAY_2'
    | 'GEN_IMAGE_DAY_3'
    | 'EDITING_SUBTITLE'
    | 'REVIEWING'
    | 'PUBLISHED';

export const STATE_LABELS: Record<ProjectState, string> = {
    DRAFT:            'Draft',
    SCRIPT_READY:     'Script Ready',
    GEN_IMAGE_DAY_1:  'Image Gen — Day 1',
    GEN_IMAGE_DAY_2:  'Image Gen — Day 2',
    GEN_IMAGE_DAY_3:  'Image Gen — Day 3',
    EDITING_SUBTITLE: 'Editing & Subtitles',
    REVIEWING:        'Reviewing',
    PUBLISHED:        'Published',
};

export const STATE_ORDER: ProjectState[] = [
    'DRAFT',
    'SCRIPT_READY',
    'GEN_IMAGE_DAY_1',
    'GEN_IMAGE_DAY_2',
    'GEN_IMAGE_DAY_3',
    'EDITING_SUBTITLE',
    'REVIEWING',
    'PUBLISHED',
];

// ── Context Payload ───────────────────────────────────────────────────────────

export interface ContextPayload {
    work_done:      string;
    output_url?:    string;
    notes_for_next?: string;
}

// ── Entities ──────────────────────────────────────────────────────────────────

export interface UserRef {
    id:   number;
    name: string;
}

export interface StateHistoryEntry {
    id:                 number;
    from_state:         ProjectState;
    from_state_label:   string;
    to_state:           ProjectState;
    to_state_label:     string;
    time_spent_minutes: number;
    context_payload:    ContextPayload;
    operator:           UserRef | null;
    submitted_at:       string;
}

export interface Project {
    id:             number;
    project_id:     string;
    title:          string;
    description:    string | null;
    state:          ProjectState;
    state_label:    string;
    is_claimed:     boolean;
    claimed_by:     UserRef | null;
    claimed_at:     string | null;
    created_by:     UserRef | null;
    latest_context: ContextPayload | null;
    created_at:     string;
    updated_at:     string;
    histories?:     StateHistoryEntry[];
}

export interface User {
    id:    number;
    name:  string;
    email: string;
}

// ── API Response wrappers ─────────────────────────────────────────────────────

export interface ApiList<T> {
    data: T[];
}

export interface ApiItem<T> {
    data: T;
}

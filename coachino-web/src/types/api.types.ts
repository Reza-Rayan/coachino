export interface PaginationMeta {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
}

export interface ApiPaginatedResponse<T> {
    success: boolean;
    statusCode: number;
    message: string;
    data: T[];
    meta: PaginationMeta;
    timestamp: string;
}

export interface PaginatedResult<T> {
    items: T[];
    meta: PaginationMeta;
}
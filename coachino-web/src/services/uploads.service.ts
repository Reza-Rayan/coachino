import {apiClient} from '@/lib/api-client';

export type UploadFolder =
    | 'avatars'
    | 'brands'
    | 'receipts'
    | 'progress'
    | 'general';

export interface UploadedFileResponse {
    url: string;
    fileName?: string;
    originalName?: string;
    mimeType?: string;
    size?: number;
    folder?: string;
}

interface UploadApiResponse {
    success: boolean;
    statusCode: number;
    message: string;
    data: {
        file: UploadedFileResponse;
    };
}

export async function uploadFile(
    file: File,
    folder: UploadFolder = 'avatars',
): Promise<UploadedFileResponse> {
    const formData = new FormData();
    formData.append('file', file);

    const {data} = await apiClient.post<UploadApiResponse>(
        '/uploads',
        formData,
        {
            params: {folder},
            headers: {
                'Content-Type': 'multipart/form-data',
            },
        },
    );

    const uploadedFile = data?.data?.file;

    if (!uploadedFile?.url) {
        throw new Error('آدرس فایل آپلود شده از سرور دریافت نشد.');
    }

    return uploadedFile;
}
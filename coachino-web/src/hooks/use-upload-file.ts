'use client';

import {useMutation} from '@tanstack/react-query';
import {toast} from 'sonner';
import {uploadFile, type UploadFolder} from '@/services/uploads.service';

const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024;
const ALLOWED_MIME_TYPES = [
    'image/jpeg',
    'image/png',
    'image/webp',
    'application/pdf',
];

export interface UploadFileVariables {
    file: File;
    folder?: UploadFolder;
}

export function useUploadFile() {
    return useMutation({
        mutationFn: async ({file, folder = 'avatars'}: UploadFileVariables) => {
            if (!ALLOWED_MIME_TYPES.includes(file.type)) {
                throw new Error('فرمت فایل مجاز نیست (فقط JPG, PNG, WEBP یا PDF).');
            }
            if (file.size > MAX_FILE_SIZE_BYTES) {
                throw new Error('حداکثر حجم مجاز فایل ۵ مگابایت است.');
            }
            return uploadFile(file, folder);
        },
        onError: (error: unknown) => {
            const message =
                error instanceof Error ? error.message : 'خطا در آپلود فایل.';
            toast.error(message);
        },
    });
}
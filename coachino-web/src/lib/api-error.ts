export function getApiErrorMessage(
    error: unknown,
    fallbackMessage = 'خطایی در ارتباط با سرور رخ داد.',
): string {
    const responseData = (
        error as {
            response?: {
                data?: {
                    message?: string | string[];
                    error?: string;
                };
            };
        }
    )?.response?.data;

    const rawMessage = responseData?.message;

    if (Array.isArray(rawMessage) && rawMessage.length > 0) {
        return rawMessage.join(' • ');
    }

    if (typeof rawMessage === 'string' && rawMessage.trim().length > 0) {
        return rawMessage;
    }

    if (error instanceof Error && error.message) {
        return error.message;
    }

    return fallbackMessage;
}
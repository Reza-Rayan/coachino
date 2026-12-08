import {useQuery} from '@tanstack/react-query';
import {getClientPrograms} from '@/services/programs.service';
import {programsKeys} from './programs.keys';

export function useClientPrograms(clientId: string | null) {
    return useQuery({
        queryKey: programsKeys.clientPrograms(clientId ?? ''),
        queryFn: () => getClientPrograms(clientId!),
        enabled: Boolean(clientId),
    });
}
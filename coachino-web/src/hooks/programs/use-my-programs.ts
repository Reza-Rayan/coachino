import {useQuery} from '@tanstack/react-query';
import {getMyPrograms} from '@/services/programs.service';
import {programsKeys} from './programs.keys';

export function useMyPrograms() {
    return useQuery({
        queryKey: programsKeys.myPrograms(),
        queryFn: getMyPrograms,
    });
}
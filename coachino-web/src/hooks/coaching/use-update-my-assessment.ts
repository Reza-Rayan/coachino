import { useMutation, useQueryClient } from '@tanstack/react-query';
import { dashboardKeys } from '@/hooks/dashboard';
import { updateMyAssessment } from '@/services/coaching.service';
import type { UpdateClientAssessmentDto } from '@/types/coaching.types';
import { coachingKeys } from './coaching.keys';

export function useUpdateMyAssessment() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({
                         relationshipId,
                         payload,
                     }: {
            relationshipId: string;
            payload: UpdateClientAssessmentDto;
        }) => updateMyAssessment(relationshipId, payload),
        onSuccess: () => {
            void queryClient.invalidateQueries({ queryKey: coachingKeys.myCoaches() });
            void queryClient.invalidateQueries({ queryKey: dashboardKeys.client() });
        },
    });
}
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { AudioSettings } from '../backend';

export function useGetCallerAudioSettings() {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<AudioSettings>({
    queryKey: ['audioSettings'],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not available');
      return actor.getCallerAudioSettings();
    },
    enabled: !!actor && !actorFetching,
    retry: false,
  });
}

export function useSaveCallerAudioSettings() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (settings: AudioSettings) => {
      if (!actor) throw new Error('Actor not available');
      return actor.saveCallerAudioSettings(settings);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['audioSettings'] });
    },
  });
}

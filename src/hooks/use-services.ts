import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { getServices } from '@/api/service.api';
import { queryKeys } from '@/constants/query-keys';
import { Service } from '@/types/service.types';

// Services offered at a branch (all services when no branch is chosen).
// `initial` is the server-rendered list for `initialBranchId`, so the first paint needs no request.
export function useBranchServices(branchId: string | undefined, initial?: { branchId?: string; services: Service[] }) {
  return useQuery({
    queryKey: queryKeys.services(branchId),
    queryFn: () => getServices(branchId),
    initialData: initial && initial.branchId === branchId ? initial.services : undefined,
    placeholderData: keepPreviousData, // keep the old list on screen while switching branch
    staleTime: 1000 * 60 * 30,
  });
}

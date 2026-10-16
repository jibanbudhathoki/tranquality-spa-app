import { useQuery } from '@tanstack/react-query';
import { getServices } from '@/api/service.api';
import { queryKeys } from '@/constants/query-keys';
import { Service } from '@/types/service.types';

// Services offered at a branch (all services when no branch is chosen).
// `initial` is the server-rendered list for `initialBranchId`, so the first paint needs no request.
// A branch not loaded before is pending (show skeletons); one loaded before comes from the cache.
export function useBranchServices(branchId: string | undefined, initial?: { branchId?: string; services: Service[] }) {
  return useQuery({
    queryKey: queryKeys.services(branchId),
    queryFn: () => getServices(branchId),
    initialData: initial && initial.branchId === branchId ? initial.services : undefined,
    staleTime: 1000 * 60 * 30,
  });
}

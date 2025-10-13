import { useQueryClient } from '@tanstack/react-query'
import { useCrudapp3AccountsQueryKey } from './use-crudapp3-accounts-query-key'

export function useCrudapp3AccountsInvalidate() {
  const queryClient = useQueryClient()
  const queryKey = useCrudapp3AccountsQueryKey()

  return () => queryClient.invalidateQueries({ queryKey })
}

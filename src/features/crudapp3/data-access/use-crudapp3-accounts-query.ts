import { useSolana } from '@/components/solana/use-solana'
import { useQuery } from '@tanstack/react-query'
import { getCrudapp3ProgramAccounts } from '@project/anchor'
import { useCrudapp3AccountsQueryKey } from './use-crudapp3-accounts-query-key'

export function useCrudapp3AccountsQuery() {
  const { client } = useSolana()

  return useQuery({
    queryKey: useCrudapp3AccountsQueryKey(),
    queryFn: async () => await getCrudapp3ProgramAccounts(client.rpc),
  })
}

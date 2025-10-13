import { useSolana } from '@/components/solana/use-solana'

export function useCrudapp3AccountsQueryKey() {
  const { cluster } = useSolana()

  return ['crudapp3', 'accounts', { cluster }]
}

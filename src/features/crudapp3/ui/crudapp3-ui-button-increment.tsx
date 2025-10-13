import { Crudapp3Account } from '@project/anchor'
import { UiWalletAccount } from '@wallet-ui/react'
import { Button } from '@/components/ui/button'
import { useCrudapp3IncrementMutation } from '../data-access/use-crudapp3-increment-mutation'

export function Crudapp3UiButtonIncrement({ account, crudapp3 }: { account: UiWalletAccount; crudapp3: Crudapp3Account }) {
  const incrementMutation = useCrudapp3IncrementMutation({ account, crudapp3 })

  return (
    <Button variant="outline" onClick={() => incrementMutation.mutateAsync()} disabled={incrementMutation.isPending}>
      Increment
    </Button>
  )
}

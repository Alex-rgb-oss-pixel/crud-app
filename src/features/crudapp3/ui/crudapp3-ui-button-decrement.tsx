import { Crudapp3Account } from '@project/anchor'
import { UiWalletAccount } from '@wallet-ui/react'
import { Button } from '@/components/ui/button'

import { useCrudapp3DecrementMutation } from '../data-access/use-crudapp3-decrement-mutation'

export function Crudapp3UiButtonDecrement({ account, crudapp3 }: { account: UiWalletAccount; crudapp3: Crudapp3Account }) {
  const decrementMutation = useCrudapp3DecrementMutation({ account, crudapp3 })

  return (
    <Button variant="outline" onClick={() => decrementMutation.mutateAsync()} disabled={decrementMutation.isPending}>
      Decrement
    </Button>
  )
}

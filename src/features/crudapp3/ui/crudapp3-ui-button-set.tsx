import { Crudapp3Account } from '@project/anchor'
import { UiWalletAccount } from '@wallet-ui/react'
import { Button } from '@/components/ui/button'

import { useCrudapp3SetMutation } from '@/features/crudapp3/data-access/use-crudapp3-set-mutation'

export function Crudapp3UiButtonSet({ account, crudapp3 }: { account: UiWalletAccount; crudapp3: Crudapp3Account }) {
  const setMutation = useCrudapp3SetMutation({ account, crudapp3 })

  return (
    <Button
      variant="outline"
      onClick={() => {
        const value = window.prompt('Set value to:', crudapp3.data.count.toString() ?? '0')
        if (!value || parseInt(value) === crudapp3.data.count || isNaN(parseInt(value))) {
          return
        }
        return setMutation.mutateAsync(parseInt(value))
      }}
      disabled={setMutation.isPending}
    >
      Set
    </Button>
  )
}

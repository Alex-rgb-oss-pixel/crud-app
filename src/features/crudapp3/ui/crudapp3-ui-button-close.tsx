import { Crudapp3Account } from '@project/anchor'
import { UiWalletAccount } from '@wallet-ui/react'
import { Button } from '@/components/ui/button'

import { useCrudapp3CloseMutation } from '@/features/crudapp3/data-access/use-crudapp3-close-mutation'

export function Crudapp3UiButtonClose({ account, crudapp3 }: { account: UiWalletAccount; crudapp3: Crudapp3Account }) {
  const closeMutation = useCrudapp3CloseMutation({ account, crudapp3 })

  return (
    <Button
      variant="destructive"
      onClick={() => {
        if (!window.confirm('Are you sure you want to close this account?')) {
          return
        }
        return closeMutation.mutateAsync()
      }}
      disabled={closeMutation.isPending}
    >
      Close
    </Button>
  )
}

import { Button } from '@/components/ui/button'
import { UiWalletAccount } from '@wallet-ui/react'

import { useCrudapp3InitializeMutation } from '@/features/crudapp3/data-access/use-crudapp3-initialize-mutation'

export function Crudapp3UiButtonInitialize({ account }: { account: UiWalletAccount }) {
  const mutationInitialize = useCrudapp3InitializeMutation({ account })

  return (
    <Button onClick={() => mutationInitialize.mutateAsync()} disabled={mutationInitialize.isPending}>
      Initialize Crudapp3 {mutationInitialize.isPending && '...'}
    </Button>
  )
}

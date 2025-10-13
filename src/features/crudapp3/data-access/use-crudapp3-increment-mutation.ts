import { Crudapp3Account, getIncrementInstruction } from '@project/anchor'
import { UiWalletAccount, useWalletUiSigner } from '@wallet-ui/react'
import { useWalletUiSignAndSend } from '@wallet-ui/react-gill'
import { useMutation } from '@tanstack/react-query'
import { toastTx } from '@/components/toast-tx'
import { useCrudapp3AccountsInvalidate } from './use-crudapp3-accounts-invalidate'

export function useCrudapp3IncrementMutation({
  account,
  crudapp3,
}: {
  account: UiWalletAccount
  crudapp3: Crudapp3Account
}) {
  const invalidateAccounts = useCrudapp3AccountsInvalidate()
  const signAndSend = useWalletUiSignAndSend()
  const signer = useWalletUiSigner({ account })

  return useMutation({
    mutationFn: async () => await signAndSend(getIncrementInstruction({ crudapp3: crudapp3.address }), signer),
    onSuccess: async (tx) => {
      toastTx(tx)
      await invalidateAccounts()
    },
  })
}

import { Crudapp3Account, getDecrementInstruction } from '@project/anchor'
import { useMutation } from '@tanstack/react-query'
import { UiWalletAccount, useWalletUiSigner } from '@wallet-ui/react'
import { useWalletUiSignAndSend } from '@wallet-ui/react-gill'
import { toastTx } from '@/components/toast-tx'
import { useCrudapp3AccountsInvalidate } from './use-crudapp3-accounts-invalidate'

export function useCrudapp3DecrementMutation({
  account,
  crudapp3,
}: {
  account: UiWalletAccount
  crudapp3: Crudapp3Account
}) {
  const invalidateAccounts = useCrudapp3AccountsInvalidate()
  const signer = useWalletUiSigner({ account })
  const signAndSend = useWalletUiSignAndSend()

  return useMutation({
    mutationFn: async () => await signAndSend(getDecrementInstruction({ crudapp3: crudapp3.address }), signer),
    onSuccess: async (tx) => {
      toastTx(tx)
      await invalidateAccounts()
    },
  })
}

import { Crudapp3UiCard } from './crudapp3-ui-card'
import { useCrudapp3AccountsQuery } from '@/features/crudapp3/data-access/use-crudapp3-accounts-query'
import { UiWalletAccount } from '@wallet-ui/react'

export function Crudapp3UiList({ account }: { account: UiWalletAccount }) {
  const crudapp3AccountsQuery = useCrudapp3AccountsQuery()

  if (crudapp3AccountsQuery.isLoading) {
    return <span className="loading loading-spinner loading-lg"></span>
  }

  if (!crudapp3AccountsQuery.data?.length) {
    return (
      <div className="text-center">
        <h2 className={'text-2xl'}>No accounts</h2>
        No accounts found. Initialize one to get started.
      </div>
    )
  }

  return (
    <div className="grid lg:grid-cols-2 gap-4">
      {crudapp3AccountsQuery.data?.map((crudapp3) => (
        <Crudapp3UiCard account={account} key={crudapp3.address} crudapp3={crudapp3} />
      ))}
    </div>
  )
}

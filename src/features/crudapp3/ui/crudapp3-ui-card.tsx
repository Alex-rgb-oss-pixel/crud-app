import { Crudapp3Account } from '@project/anchor'
import { ellipsify, UiWalletAccount } from '@wallet-ui/react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { AppExplorerLink } from '@/components/app-explorer-link'
import { Crudapp3UiButtonClose } from './crudapp3-ui-button-close'
import { Crudapp3UiButtonDecrement } from './crudapp3-ui-button-decrement'
import { Crudapp3UiButtonIncrement } from './crudapp3-ui-button-increment'
import { Crudapp3UiButtonSet } from './crudapp3-ui-button-set'

export function Crudapp3UiCard({ account, crudapp3 }: { account: UiWalletAccount; crudapp3: Crudapp3Account }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Crudapp3: {crudapp3.data.count}</CardTitle>
        <CardDescription>
          Account: <AppExplorerLink address={crudapp3.address} label={ellipsify(crudapp3.address)} />
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex gap-4 justify-evenly">
          <Crudapp3UiButtonIncrement account={account} crudapp3={crudapp3} />
          <Crudapp3UiButtonSet account={account} crudapp3={crudapp3} />
          <Crudapp3UiButtonDecrement account={account} crudapp3={crudapp3} />
          <Crudapp3UiButtonClose account={account} crudapp3={crudapp3} />
        </div>
      </CardContent>
    </Card>
  )
}

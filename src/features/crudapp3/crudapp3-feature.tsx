import { useSolana } from '@/components/solana/use-solana'
import { WalletDropdown } from '@/components/wallet-dropdown'
import { AppHero } from '@/components/app-hero'
import { Crudapp3UiButtonInitialize } from './ui/crudapp3-ui-button-initialize'
import { Crudapp3UiList } from './ui/crudapp3-ui-list'
import { Crudapp3UiProgramExplorerLink } from './ui/crudapp3-ui-program-explorer-link'
import { Crudapp3UiProgramGuard } from './ui/crudapp3-ui-program-guard'

export default function Crudapp3Feature() {
  const { account } = useSolana()

  return (
    <Crudapp3UiProgramGuard>
      <AppHero
        title="Crudapp3"
        subtitle={
          account
            ? "Initialize a new crudapp3 onchain by clicking the button. Use the program's methods (increment, decrement, set, and close) to change the state of the account."
            : 'Select a wallet to run the program.'
        }
      >
        <p className="mb-6">
          <Crudapp3UiProgramExplorerLink />
        </p>
        {account ? (
          <Crudapp3UiButtonInitialize account={account} />
        ) : (
          <div style={{ display: 'inline-block' }}>
            <WalletDropdown />
          </div>
        )}
      </AppHero>
      {account ? <Crudapp3UiList account={account} /> : null}
    </Crudapp3UiProgramGuard>
  )
}

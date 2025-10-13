import { CRUDAPP3_PROGRAM_ADDRESS } from '@project/anchor'
import { AppExplorerLink } from '@/components/app-explorer-link'
import { ellipsify } from '@wallet-ui/react'

export function Crudapp3UiProgramExplorerLink() {
  return <AppExplorerLink address={CRUDAPP3_PROGRAM_ADDRESS} label={ellipsify(CRUDAPP3_PROGRAM_ADDRESS)} />
}

// Here we export some useful types and functions for interacting with the Anchor program.
import { Account, getBase58Decoder, SolanaClient } from 'gill'
import { getProgramAccountsDecoded } from './helpers/get-program-accounts-decoded'
import { Crudapp3, CRUDAPP3_DISCRIMINATOR, CRUDAPP3_PROGRAM_ADDRESS, getCrudapp3Decoder } from './client/js'
import Crudapp3IDL from '../target/idl/crudapp3.json'

export type Crudapp3Account = Account<Crudapp3, string>

// Re-export the generated IDL and type
export { Crudapp3IDL }

export * from './client/js'

export function getCrudapp3ProgramAccounts(rpc: SolanaClient['rpc']) {
  return getProgramAccountsDecoded(rpc, {
    decoder: getCrudapp3Decoder(),
    filter: getBase58Decoder().decode(CRUDAPP3_DISCRIMINATOR),
    programAddress: CRUDAPP3_PROGRAM_ADDRESS,
  })
}

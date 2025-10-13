import {
  Blockhash,
  createSolanaClient,
  createTransaction,
  generateKeyPairSigner,
  Instruction,
  isSolanaError,
  KeyPairSigner,
  signTransactionMessageWithSigners,
} from 'gill'
import {
  fetchCrudapp3,
  getCloseInstruction,
  getDecrementInstruction,
  getIncrementInstruction,
  getInitializeInstruction,
  getSetInstruction,
} from '../src'
// @ts-ignore error TS2307 suggest setting `moduleResolution` but this is already configured
import { loadKeypairSignerFromFile } from 'gill/node'

const { rpc, sendAndConfirmTransaction } = createSolanaClient({ urlOrMoniker: process.env.ANCHOR_PROVIDER_URL! })

describe('crudapp3', () => {
  let payer: KeyPairSigner
  let crudapp3: KeyPairSigner

  beforeAll(async () => {
    crudapp3 = await generateKeyPairSigner()
    payer = await loadKeypairSignerFromFile(process.env.ANCHOR_WALLET!)
  })

  it('Initialize Crudapp3', async () => {
    // ARRANGE
    expect.assertions(1)
    const ix = getInitializeInstruction({ payer: payer, crudapp3: crudapp3 })

    // ACT
    await sendAndConfirm({ ix, payer })

    // ASSER
    const currentCrudapp3 = await fetchCrudapp3(rpc, crudapp3.address)
    expect(currentCrudapp3.data.count).toEqual(0)
  })

  it('Increment Crudapp3', async () => {
    // ARRANGE
    expect.assertions(1)
    const ix = getIncrementInstruction({
      crudapp3: crudapp3.address,
    })

    // ACT
    await sendAndConfirm({ ix, payer })

    // ASSERT
    const currentCount = await fetchCrudapp3(rpc, crudapp3.address)
    expect(currentCount.data.count).toEqual(1)
  })

  it('Increment Crudapp3 Again', async () => {
    // ARRANGE
    expect.assertions(1)
    const ix = getIncrementInstruction({ crudapp3: crudapp3.address })

    // ACT
    await sendAndConfirm({ ix, payer })

    // ASSERT
    const currentCount = await fetchCrudapp3(rpc, crudapp3.address)
    expect(currentCount.data.count).toEqual(2)
  })

  it('Decrement Crudapp3', async () => {
    // ARRANGE
    expect.assertions(1)
    const ix = getDecrementInstruction({
      crudapp3: crudapp3.address,
    })

    // ACT
    await sendAndConfirm({ ix, payer })

    // ASSERT
    const currentCount = await fetchCrudapp3(rpc, crudapp3.address)
    expect(currentCount.data.count).toEqual(1)
  })

  it('Set crudapp3 value', async () => {
    // ARRANGE
    expect.assertions(1)
    const ix = getSetInstruction({ crudapp3: crudapp3.address, value: 42 })

    // ACT
    await sendAndConfirm({ ix, payer })

    // ASSERT
    const currentCount = await fetchCrudapp3(rpc, crudapp3.address)
    expect(currentCount.data.count).toEqual(42)
  })

  it('Set close the crudapp3 account', async () => {
    // ARRANGE
    expect.assertions(1)
    const ix = getCloseInstruction({
      payer: payer,
      crudapp3: crudapp3.address,
    })

    // ACT
    await sendAndConfirm({ ix, payer })

    // ASSERT
    try {
      await fetchCrudapp3(rpc, crudapp3.address)
    } catch (e) {
      if (!isSolanaError(e)) {
        throw new Error(`Unexpected error: ${e}`)
      }
      expect(e.message).toEqual(`Account not found at address: ${crudapp3.address}`)
    }
  })
})

// Helper function to keep the tests DRY
let latestBlockhash: Awaited<ReturnType<typeof getLatestBlockhash>> | undefined
async function getLatestBlockhash(): Promise<Readonly<{ blockhash: Blockhash; lastValidBlockHeight: bigint }>> {
  if (latestBlockhash) {
    return latestBlockhash
  }
  return await rpc
    .getLatestBlockhash()
    .send()
    .then(({ value }) => value)
}
async function sendAndConfirm({ ix, payer }: { ix: Instruction; payer: KeyPairSigner }) {
  const tx = createTransaction({
    feePayer: payer,
    instructions: [ix],
    version: 'legacy',
    latestBlockhash: await getLatestBlockhash(),
  })
  const signedTransaction = await signTransactionMessageWithSigners(tx)
  return await sendAndConfirmTransaction(signedTransaction)
}

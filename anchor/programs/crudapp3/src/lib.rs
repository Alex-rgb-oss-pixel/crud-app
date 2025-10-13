#![allow(clippy::result_large_err)]

use anchor_lang::prelude::*;

declare_id!("Count3AcZucFDPSFBAeHkQ6AvttieKUkyJ8HiQGhQwe");

#[program]
pub mod crudapp3 {
    use super::*;

    pub fn close(_ctx: Context<CloseCrudapp3>) -> Result<()> {
        Ok(())
    }

    pub fn decrement(ctx: Context<Update>) -> Result<()> {
        ctx.accounts.crudapp3.count = ctx.accounts.crudapp3.count.checked_sub(1).unwrap();
        Ok(())
    }

    pub fn increment(ctx: Context<Update>) -> Result<()> {
        ctx.accounts.crudapp3.count = ctx.accounts.crudapp3.count.checked_add(1).unwrap();
        Ok(())
    }

    pub fn initialize(_ctx: Context<InitializeCrudapp3>) -> Result<()> {
        Ok(())
    }

    pub fn set(ctx: Context<Update>, value: u8) -> Result<()> {
        ctx.accounts.crudapp3.count = value.clone();
        Ok(())
    }
}

#[derive(Accounts)]
pub struct InitializeCrudapp3<'info> {
    #[account(mut)]
    pub payer: Signer<'info>,

    #[account(
  init,
  space = 8 + Crudapp3::INIT_SPACE,
  payer = payer
    )]
    pub crudapp3: Account<'info, Crudapp3>,
    pub system_program: Program<'info, System>,
}
#[derive(Accounts)]
pub struct CloseCrudapp3<'info> {
    #[account(mut)]
    pub payer: Signer<'info>,

    #[account(
  mut,
  close = payer, // close account and return lamports to payer
    )]
    pub crudapp3: Account<'info, Crudapp3>,
}

#[derive(Accounts)]
pub struct Update<'info> {
    #[account(mut)]
    pub crudapp3: Account<'info, Crudapp3>,
}

#[account]
#[derive(InitSpace)]
pub struct Crudapp3 {
    count: u8,
}

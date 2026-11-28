import { getAddress } from "viem";

/**
 * The contract books credits under str(sender_address), the mixed-case EIP-55 form, and
 * get_credit looks the given string up as is. Wallets hand out lowercase addresses, so the
 * lookup has to be made in the chain's form or it always reads zero.
 */
export const chainAddress = (address: string): string => getAddress(address.trim().toLowerCase());

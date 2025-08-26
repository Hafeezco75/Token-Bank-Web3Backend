import { getFullnodeUrl } from "@mysten/sui/client";
import { getFaucetHost } from "@mysten/sui/faucet";
import { Transaction } from "@mysten/sui/transactions";
import { SuiClient } from "@mysten/sui/client";


const status = await getFaucetHost("testnet");
const requestStatus = await getFullnodeUrl("testnet");

const transactionResponse = (id: object, status: string, amount: BigUint64Array, transferTxDigest: string, timestamp: BigUint64Array) => ({
  coins_sent: {
    id: id,
    status: status,
    amount: amount,
    txDigest: transferTxDigest,
    timestamp: timestamp
  }
});

const suiClient = new SuiClient({ url: requestStatus });


async function sendCoins(senderAddress: string, recipientAddress: string, amount: number) {
  const coins = await suiClient.getCoins({ owner: senderAddress });

  const initTx = new Transaction();
  
  const [coinSplit] = await initTx.splitCoins(initTx.gas, [initTx.pure.u64(amount)]);

  initTx.transferObjects([coinSplit], initTx.pure.address(recipientAddress));

}

console.log(transactionResponse);

console.log(sendCoins);

export { status, requestStatus, transactionResponse, sendCoins };


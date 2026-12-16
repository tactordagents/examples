import { createClient } from "@tactordagents/sdk";
export const intents=[
  {id:"treasury",agent:"Treasury",amount:4000,priority:2},
  {id:"liquidity",agent:"Liquidity",amount:3500,priority:1},
  {id:"payment",agent:"Payment",amount:2000},
  {id:"rebalance",agent:"Rebalance",amount:3000,allowPartial:true}
];
const client=createClient({capacity:10000});
export const plan=client.simulateAllocation(intents);
console.log(JSON.stringify(plan,null,2));

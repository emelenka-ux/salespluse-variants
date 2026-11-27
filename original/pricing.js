export const periods=[1,3,6,12];
export const offers={RU:{currency:'RUB',totals:[690,1890,3540,6480]},EU:{currency:'EUR',totals:[9,24,45,84]},US:{currency:'USD',totals:[9,24,45,84]}};
export function quote(market,index,seats=1){const plan=offers[market];if(!plan||!Number.isInteger(index)||index<0||index>3||!Number.isInteger(seats)||seats<1||seats>50)throw Error('Invalid quote');const perSeat=plan.totals[index];return {currency:plan.currency,months:periods[index],seats,perSeat,total:perSeat*seats,monthly:perSeat/periods[index],discount:100*(1-perSeat/(plan.totals[0]*periods[index]))};}

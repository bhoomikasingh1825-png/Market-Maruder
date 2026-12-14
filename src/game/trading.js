export const tradeRates = {
  goldToCredits: {
    from: "gold",
    to: "credits",
    amountFrom: 1,
    amountTo: 5,
  },
};

export function tradeGoldForCredits(player) {
  const rate = tradeRates.goldToCredits;

  if (player[rate.from] < rate.amountFrom) {
    return player;
  }

  return {
    ...player,
    [rate.from]: player[rate.from] - rate.amountFrom,
    [rate.to]: player[rate.to] + rate.amountTo,
  };
}
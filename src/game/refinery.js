export const refineryRates = {
  gold: {
    oreCost: 2,
    reward: 1,
  },

  credits: {
    oreCost: 2,
    reward: 3,
  },

  seeds: {
    oreCost: 2,
    reward: 2,
  },
};
export function convertOre(player, type) {
  const rate = refineryRates[type];

  if (!rate) {
    return player;
  }

  if (player.ore < rate.oreCost) {
    return player;
  }

  return {
    ...player,
    ore: player.ore - rate.oreCost,
    [type]: player[type] + rate.reward,
  };
}
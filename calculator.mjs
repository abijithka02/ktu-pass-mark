export const INTERNAL_MAX = 40;
export const ESE_MAX = 60;
export const ESE_MINIMUM = 24;
export const COMBINED_MINIMUM = 50;

export function requiredEse(internalMark) {
  if (!Number.isInteger(internalMark) || internalMark < 0 || internalMark > INTERNAL_MAX) {
    throw new RangeError('Internal mark must be a whole number from 0 to 40.');
  }

  const forCombined = COMBINED_MINIMUM - internalMark;
  return {
    internalMark,
    forCombined,
    examMinimum: ESE_MINIMUM,
    required: Math.max(ESE_MINIMUM, forCombined),
  };
}

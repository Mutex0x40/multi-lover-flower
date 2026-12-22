export const address = 'Минск, демо-студия'
export const money = (value: number) => value + ' BYN'
export const freeFrom = 90
export const deliveryFee = 10
export const shipping = (total: number, pickup: boolean) =>
	pickup || total >= freeFrom || !total ? 0 : deliveryFee

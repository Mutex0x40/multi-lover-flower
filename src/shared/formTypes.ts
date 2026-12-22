export interface Contacts {
	name: string
	phone: string
}
export interface Question extends Contacts {
	message: string
}
export interface Checkout extends Contacts {
	method: 'pickup' | 'delivery'
	pay: 'card' | 'cash'
	address: string
	gift: boolean
	recipient: string
	recipientPhone: string
	day: string
	time: string
	note: string
}
export interface Receipt {
	number: string
	day: string
	time: string
	total: number
	method: string
}

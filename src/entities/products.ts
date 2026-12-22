export interface Product {
	slug: string
	name: string
	category: string
	price: number
	description: string
	image: string
	url: string
}
export const products: Product[] = [
	{
		slug: 'zakat',
		name: 'Закат',
		category: 'Авторские',
		price: 125,
		description:
			'Розовые и персиковые розы, оранжевые акценты и тонкие веточки зелени в свободном букете.'
	},
	{
		slug: 'oblako',
		name: 'Облако',
		category: 'Авторские',
		price: 85,
		description: 'Кремовые розы с округлыми листьями эвкалипта в светлой бумаге с лентой.'
	},
	{
		slug: 'akvarel',
		name: 'Акварель',
		category: 'Авторские',
		price: 145,
		description: 'Синяя гортензия, белые цветы и свежая зелень в компактной композиции.'
	},
	{
		slug: 'may',
		name: 'Май',
		category: 'Авторские',
		price: 60,
		description: 'Нежный букет белых и бледно-розовых цветов с зелёными бутонами и длинной лентой.'
	},
	{
		slug: 'fuksiya',
		name: 'Фуксия',
		category: 'Монобукеты',
		price: 95,
		description: 'Насыщенно-розовые розы с крупными бархатистыми лепестками в плотном букете.'
	},
	{
		slug: 'persik',
		name: 'Персик',
		category: 'В коробке',
		price: 115,
		description: 'Персиковые розы и розовые хризантемы в круглой пудровой коробке.'
	},
	{
		slug: 'zhemchug',
		name: 'Жемчуг',
		category: 'В коробке',
		price: 155,
		description: 'Бордовые розы и россыпь светлых бутонов в белой коробке с алой лентой.'
	},
	{
		slug: 'veresk',
		name: 'Вереск',
		category: 'Сухоцветы',
		price: 55,
		description:
			'Веточки с тёмными семенными коробочками, светлые травы и колоски в крафтовой бумаге.'
	},
	{
		slug: 'limon',
		name: 'Лимон',
		category: 'Интерьерные',
		price: 105,
		description: 'Кремовые розы с тёплым лимонным оттенком в белой рельефной вазе.'
	},
	{
		slug: 'solnce',
		name: 'Солнце',
		category: 'Монобукеты',
		price: 80,
		description: 'Плотный букет золотисто-жёлтых роз с яркими лепестками и тёмными листьями.'
	},
	{
		slug: 'indigo',
		name: 'Индиго',
		category: 'Сухоцветы',
		price: 65,
		description: 'Сиреневые, розовые и белые сухоцветы с золотистыми акцентами в воздушном букете.'
	},
	{
		slug: 'rumyanec',
		name: 'Румянец',
		category: 'Авторские',
		price: 115,
		description:
			'Розовые розы в облаке мелких белых цветов. Светлая бумага подчёркивает округлую форму букета.'
	},
	{
		slug: 'med',
		name: 'Мёд',
		category: 'Интерьерные',
		price: 165,
		description: 'Абрикосовые и персиковые розы с тёмной зеленью в стеклянной вазе.'
	},
	{
		slug: 'shyolk',
		name: 'Шёлк',
		category: 'Монобукеты',
		price: 135,
		description: 'Пышные садовые розы с волнистыми лепестками оттенка розовой пудры.'
	},
	{
		slug: 'avgust',
		name: 'Август',
		category: 'Авторские',
		price: 75,
		description: 'Подсолнух, бордовые акценты и длинные веточки эвкалипта в плотном крафте.'
	},
	{
		slug: 'vino',
		name: 'Вино',
		category: 'Авторские',
		price: 195,
		description: 'Объёмная композиция из светлых роз, ягодных соцветий и серебристой зелени.'
	},
	{
		slug: 'vesna',
		name: 'Весна',
		category: 'Интерьерные',
		price: 85,
		description: 'Розовые тюльпаны с сочной листвой в прозрачной вазе для утреннего стола.'
	},
	{
		slug: 'kruzhevo',
		name: 'Кружево',
		category: 'Авторские',
		price: 90,
		description: 'Белоснежная гортензия и россыпь мелких цветов в складках крафтовой бумаги.'
	},
	{
		slug: 'tango',
		name: 'Танго',
		category: 'Интерьерные',
		price: 160,
		description: 'Алая и коралловая палитра, высокие стебли и воздушные веточки в стеклянной вазе.'
	},
	{
		slug: 'pudra',
		name: 'Пудра',
		category: 'Сухоцветы',
		price: 60,
		description: 'Мини-букет из кремовых и медных сухоцветов в персиковой бумаге с лентой.'
	},
	{
		slug: 'palitra',
		name: 'Палитра',
		category: 'Интерьерные',
		price: 210,
		description: 'Подсолнухи, гортензии и розы в широкой композиции для большого стола.'
	},
	{
		slug: 'lug',
		name: 'Луг',
		category: 'Авторские',
		price: 100,
		description: 'Лёгкий полевой букет с белыми, сиреневыми и нежно-розовыми цветами.'
	},
	{
		slug: 'noch',
		name: 'Ночь',
		category: 'Интерьерные',
		price: 170,
		description:
			'Насыщенные винные и фиолетовые цветы с оранжевыми акцентами для вечерней сервировки.'
	},
	{
		slug: 'plombir',
		name: 'Пломбир',
		category: 'Авторские',
		price: 145,
		description: 'Кремовые и персиковые цветы в окружении белых ромашек и зелёных листьев.'
	}
].map((product) => ({
	...product,
	image: '/bouquets/' + product.slug + '.webp',
	url: '/catalog/' + product.slug + '/'
}))

/**
 * Cooking videos, ported from bestarifood.com/cookingvideos and its four series pages (checked against YouTube on
 * 9 December 2026). To add a video, add a line with the id from its YouTube link; its pictures come from YouTube.
 *
 * Left out: three videos on the live pages that YouTube no longer shows (Air Fried Chicken Chop, Curry Fried Rice
 * and Curry Chicken Chop). Curry videos the live site lists twice are only in the curry series here.
 */
export interface CookingVideo {
  /** The English version, or the only one. */
  youtubeId: string
  /** The same recipe in Bahasa Melayu, where Bestari published both. */
  youtubeIdMs?: string
  title: string
  titleMs?: string
  seconds: number
  /** #ResipiBestari episode number. */
  episode?: number
  /** The product the video cooks with (PRODUCT_LINES), where its title, its opening card or the live page shows one. */
  productSlug?: string
  /** Uploaded below HD, so YouTube has no large picture for it. */
  isLowRes?: boolean
}

export type VideoSeriesId = 'how-to-use' | 'curry' | 'salted-egg' | 'resipi-bestari'

export interface VideoSeries {
  id: VideoSeriesId
  label: string
  description: string
  /** The first video is shown when the tab opens. */
  videos: readonly [CookingVideo, ...CookingVideo[]]
}

const FRYING_FLOUR = 'crispy-frying-flour-mix'
const TEMPURA = 'tempura'
const CHICKEN_STOCK = 'chicken-stock'
const CURRY = 'instant-curry-premix'
const SALTED_EGG = 'golden-salted-egg'

export const VIDEO_SERIES: readonly VideoSeries[] = [
  {
    id: 'how-to-use',
    label: 'How to use',
    description: 'The simple steps for cooking with Bestari products.',
    videos: [
      { youtubeId: 'KZR6Iwb8rFM', title: 'Fried Chicken', titleMs: 'Ayam Goreng', seconds: 72, productSlug: FRYING_FLOUR },
      { youtubeId: 'D6dqQOLpjOg', title: 'Spicy Garlic Fried Chicken', titleMs: 'Ayam Goreng Spicy Garlic', seconds: 68, productSlug: FRYING_FLOUR },
      { youtubeId: 'kV_6ntx4VnU', title: 'Fried Chicken Chop', titleMs: 'Chicken Chop Goreng', seconds: 90, productSlug: FRYING_FLOUR },
      { youtubeId: 'kG3V7mPQ8wY', title: 'Fried Chicken Burger', titleMs: 'Burger Ayam Goreng', seconds: 99, productSlug: FRYING_FLOUR },
      { youtubeId: 'P1J4vtlTx0A', title: 'Tempura Fish & Chips', seconds: 66, productSlug: TEMPURA },
      { youtubeId: 'SKk-0isGiuw', title: 'Tempura Prawns', titleMs: 'Udang Tempura', seconds: 99, productSlug: TEMPURA },
      { youtubeId: 'Q42PiIpi7x8', title: 'Garlic Butter Chicken Rice', titleMs: 'Nasi Ayam Mentega Bawang Putih', seconds: 86, productSlug: CHICKEN_STOCK },
      { youtubeId: '8eq3a9_1PIg', title: 'Fishball Soup', titleMs: 'Sup Bebola Ikan', seconds: 56, productSlug: CHICKEN_STOCK },
      { youtubeId: '83V51AgSzYY', title: 'Mala Fried Rice', titleMs: 'Nasi Goreng Mala', seconds: 58 },
      // The live page calls this one Hokkien Mee; the video itself is titled Mee Hailam Seafood.
      { youtubeId: 'RwDJRkVrA2o', title: 'Seafood Hailam Mee', titleMs: 'Mee Hailam Seafood', seconds: 48 },
      { youtubeId: 'KzjVIB3u570', title: 'Dry Chilli Pan Mee', seconds: 52 },
      { youtubeId: 'YdOw4_3f_28', title: 'Custard', titleMs: 'Kastard', seconds: 59, productSlug: 'custard' },
      { youtubeId: 'DTav7cYwik8', title: 'Cucur', seconds: 58, productSlug: 'cucur' },
      { youtubeId: 'G3jESe8RWFE', title: 'Instant Mashed Potatoes', seconds: 39, productSlug: 'instant-mashed-potatoes' },
    ],
  },
  {
    id: 'curry',
    label: 'Curry',
    description: 'From curry chicken to curry pizza, with Bestari Instant Curry Powder Premix.',
    videos: [
      { youtubeId: 'fvWXN3qudkE', title: 'Curry Chicken', seconds: 164, productSlug: CURRY },
      { youtubeId: 'Dksc4mpD6hw', youtubeIdMs: '_Vnmqb5yKYU', title: 'Fish & Seafood Curry', titleMs: 'Kari Ikan & Makanan Laut', seconds: 130, productSlug: CURRY },
      { youtubeId: 'LrZpko2oKBo', youtubeIdMs: 'Xdc3qklp9eU', title: 'Curry Pasta', titleMs: 'Pasta Kari', seconds: 113, productSlug: CURRY },
      { youtubeId: 'MSfemH9SiMI', youtubeIdMs: 'tNaLh5M1eWM', title: 'Curry Pizza', titleMs: 'Pizza Kari', seconds: 148, productSlug: CURRY },
      { youtubeId: 'Fw-dhljS3P4', title: 'Chicken Rendang', titleMs: 'Rendang Ayam', seconds: 99, productSlug: CURRY },
      { youtubeId: 'V0zQtkOEbQ8', title: 'Curry Puff', titleMs: 'Karipap', seconds: 129, productSlug: CURRY },
      { youtubeId: 'rQ94J0te0-U', title: 'Air Fried Curry Chicken Chop', seconds: 61, productSlug: CURRY },
    ],
  },
  {
    id: 'salted-egg',
    label: 'Salted egg',
    description: 'Everyday dishes with Bestari Golden Salted Egg Seasoning.',
    videos: [
      { youtubeId: '7xJG1fuliZQ', title: 'Fried Chicken with Salted Egg Sauce', seconds: 80, productSlug: SALTED_EGG },
      { youtubeId: 'VfbXVZwZOyk', title: 'Fried Chicken with Salted Egg Sprinkle', seconds: 76, productSlug: SALTED_EGG },
      { youtubeId: 'XV-6LfsVwXk', title: 'Salted Egg Eggplant', seconds: 85, productSlug: SALTED_EGG },
      { youtubeId: 'ThxYDV_muEw', title: 'Salted Egg Seafood', seconds: 103, productSlug: SALTED_EGG },
      { youtubeId: 'Pvsi_QpzaXA', title: 'Salted Egg Fried Bihun', seconds: 68, productSlug: SALTED_EGG },
    ],
  },
  {
    id: 'resipi-bestari',
    label: '#ResipiBestari',
    description: 'Recipes from our guest chefs to try at home.',
    videos: [
      { episode: 30, youtubeId: 'XJ-WNmZAIXY', youtubeIdMs: 'GvWjZHZcp6s', title: 'Salted Egg German Cookies', titleMs: 'Biskut German Telur Masin', seconds: 139 },
      { episode: 29, youtubeId: 'i9KiXNu6OEk', youtubeIdMs: 'Na-27tddbDA', title: 'Korean Fried Chicken Dakgangjeong', titleMs: 'Ayam Goreng Korea Dakgangjeong', seconds: 159 },
      { episode: 28, youtubeId: 'clvLSSsvUrw', youtubeIdMs: 'LqRuWkrp_wM', title: 'Crème Brûlée', seconds: 127 },
      { episode: 27, youtubeId: '9EweUmTXQkM', youtubeIdMs: '_oZN8VWdoiE', title: 'Kampung-Style Tom Yam Chicken', titleMs: 'Tom Yam Ayam ala Kampung', seconds: 98 },
      { episode: 26, youtubeId: 'A7t0qQI4Tck', youtubeIdMs: 'gsk4OtNrqOE', title: 'Golden Mozzarella Shrimp Rolls', titleMs: 'Udang Goreng Cheese Mozzarella', seconds: 121 },
      { episode: 25, youtubeId: 'IolAWUAJXYg', youtubeIdMs: 'e21vtMc_3No', title: 'Crispy Red Bean Roll', titleMs: 'Popiah Kacang Merah Crispy', seconds: 119 },
      { episode: 24, youtubeId: 'VVLjJtLbQeA', youtubeIdMs: 'cr5d9NseIvc', title: 'Golden Bursting Lava Ball', titleMs: 'Bebola Letusan Lava Emas', seconds: 119 },
      { episode: 23, youtubeId: 'bYfC_MOwxSs', youtubeIdMs: 'TC8KrC_sFzk', title: 'Sarawak-Style Black Beef Rendang', titleMs: 'Rendang Hitam Daging Sarawak', seconds: 125 },
      // Both titles are cut short on YouTube.
      { episode: 22, youtubeId: 'bnFozWll8dA', youtubeIdMs: 'jpdTZ0v7zN8', title: 'Pan-Grilled Salmon with Purple Potato Rosti', titleMs: 'Salmon Panggang dengan Kentang', seconds: 149 },
      { episode: 21, youtubeId: 's6bwXUjT-a8', youtubeIdMs: 'S03_H1bPQbk', title: 'Satay Roasted Chicken', titleMs: 'Ayam Panggang Satay', seconds: 102 },
      { episode: 20, youtubeId: 'gPXL1PU0h1c', youtubeIdMs: '33E5UoDNjOM', title: 'Mackerel with Tamarind Sauce', titleMs: 'Ikan Tenggiri dengan Sos Asam Jawa', seconds: 112 },
      { episode: 19, youtubeId: 'G4l4RZO_H0Y', youtubeIdMs: 'nk9iRzmPWmM', title: 'Malaysian-Style Sea Bass Soup', titleMs: 'Sup Ikan Siakap', seconds: 86 },
      { episode: 18, youtubeId: 'F_labrTdEqM', youtubeIdMs: 'UHu2nUi4GAA', title: 'Pan-Seared Lamb Kofta with Raita', titleMs: 'Kofta Kambing dengan Sos Raita', seconds: 99 },
      { episode: 17, youtubeId: 'A09ZtAli-VI', youtubeIdMs: 'rsh-lv3nlck', title: 'Seafood Paella', titleMs: 'Paella Makanan Laut', seconds: 117 },
      { episode: 16, youtubeId: 'kBF4TN1myAM', youtubeIdMs: 'E401pA9btFI', title: 'Tempura Mixed Vegetables', seconds: 82, productSlug: TEMPURA, isLowRes: true },
      { episode: 15, youtubeId: 'ijy76dh-94U', title: 'Fettuccine Seafood Curry', seconds: 67 },
      { episode: 14, youtubeId: 'c8uaKFKHvgk', title: 'Honey Chicken with Salad', seconds: 68 },
      { episode: 13, youtubeId: 'hpp_yZM4cFA', title: 'Vegan Mix Up', seconds: 59 },
      { episode: 12, youtubeId: 'YrG4jFdu6C4', title: 'Szechuan-Style Chicken', seconds: 59 },
      { episode: 11, youtubeId: 'WHv2PpO10i0', title: 'Fillet O Salsa Sauce', seconds: 70 },
      { episode: 10, youtubeId: 'fUT67pYStkM', title: 'Seafood and Vege Pasta', seconds: 65 },
      { episode: 9, youtubeId: 'nfNW-L1K2oY', title: 'Stir-Fried Squid with Aromatic Spices', seconds: 60 },
      { episode: 8, youtubeId: '8KC-Pyzkxig', title: 'Beef Bolognese Pasta', seconds: 68 },
      { episode: 7, youtubeId: 'QJD4tgVpwhE', title: 'Lamb Chop with Black Pepper Sauce', seconds: 69 },
      { episode: 6, youtubeId: 'TFAY6OvOwBg', title: 'Bangbang Shrimp Pasta', seconds: 60 },
      { episode: 5, youtubeId: 'FQ-Bg03qAN8', title: 'Honey Garlic Stir-Fried Beef', seconds: 60 },
      { episode: 4, youtubeId: 's0G-kSaJ9Js', title: 'Chicken Masala', seconds: 70 },
      { episode: 3, youtubeId: 'kXCgFL3eVwA', title: 'Seafood Platter', seconds: 50 },
      { episode: 2, youtubeId: 'QemPpgboYYs', title: 'Grilled Shrimps and Dory', seconds: 50 },
      { episode: 1, youtubeId: 'j7AxXyNi3jA', title: 'Salted Egg Seafood Spaghetti', seconds: 50 },
    ],
  },
]

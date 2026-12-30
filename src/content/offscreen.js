import { x } from './campus'

/* The person behind the work: one line for each group of photos. A photo is [description for screen readers, columns out of 6, focus]. */
export const groups = [
  ['photo', x('Photography', 'Fotografi'), [
    [x('Temple roof, Tokyo', 'Atap kuil, Tokyo')], [x('White bicycle, Tokyo', 'Sepeda putih, Tokyo')], [x('Tokyo from the viewfinder', 'Kamera, Tokyo')], [x('Closed shop, Tokyo', 'Toko tutup, Tokyo')],
    [x('Prayer boards, Tokyo', 'Kuil, Tokyo')], [x('Late afternoon, Tokyo', 'Sore di Tokyo')], [x('Tokyo Tower', 'Tokyo Tower')], [x('Pagoda, Tokyo', 'Pagoda, Tokyo')]]],
  ['ride', x('Riding', 'Motoran'), [
    [x('Motorbikes and a Beetle', 'Motor dan VW kodok'), 6, '50% 78%'], [x('Into the fog', 'Berkabut'), 3, '50% 80%'], [x('A stop at the waterfall', 'Air terjun'), 3, '50% 88%']]],
  ['make', x('Physical products', 'Desain produk fisik'), [
    [x('PEDATI, Bandung 2024', 'PEDATI, Bandung 2024'), 4, '50% 40%'], [x('E-Tricycle prototype', 'Prototipe E-Tricycle'), 2, '60% 70%'], [x('Printed boards', 'Lembar presentasi'), 2, '50% 70%'], [x('PEDATI on show', 'PEDATI dipamerkan'), 4]]],
  ['field', x('Field research', 'Riset lapangan'), [
    [x('A phone credit counter', 'Konter pulsa'), 6, '50% 58%'], [x('Tower site', 'Lokasi menara'), 2, '50% 75%'], [x('Testing PEDATI', 'Uji coba PEDATI'), 4]]],
  ['team', x('Office team', 'Tim kantor'), [
    [x('KUT turns 12', 'Ulang tahun KUT ke-12'), 4, '50% 60%'], [x('Around the fire', 'Api unggun'), 2, '50% 88%'], [x('1st place, 2024', 'Juara 1, 2024'), 2, '50% 40%'], [x('Kisel Group, 2026', 'Kisel Group, 2026'), 4, '50% 70%']]],
]
// what shows before a line is chosen: one photo of each
export const mix = [['team', 1, 4], ['photo', 2, 2], ['ride', 3, 2], ['make', 1, 2], ['field', 1, 2]]

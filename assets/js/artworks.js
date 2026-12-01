// Artworks shown on the site. Paintings are in the public domain; the two photographs carry their own licences.
// src: file in assets/img; page: the Wikimedia Commons file page (source and licence).
const C = 'https://commons.wikimedia.org/wiki/File:';
export const ARTWORKS = [
  { id: 'venus', it: 'La nascita di Venere', who: 'Sandro Botticelli, c. 1485', where: 'Firenze, Galleria degli Uffizi', art: 'pittura', city: 'firenze', lic: 'Public domain', page: C + 'Sandro_Botticelli_-_La_nascita_di_Venere_-_Google_Art_Project_-_edited.jpg' },
  { id: 'monalisa', it: 'La Gioconda', who: 'Leonardo da Vinci, c. 1503–1519', where: 'Parigi, Musée du Louvre', art: 'pittura', lic: 'Public domain', page: C + 'Mona_Lisa,_by_Leonardo_da_Vinci,_from_C2RMF_retouched.jpg' },
  { id: 'adam', it: 'La creazione di Adamo', who: 'Michelangelo, c. 1512', where: 'Città del Vaticano, Cappella Sistina', art: 'pittura', city: 'roma', lic: 'Public domain', page: C + 'Michelangelo_-_Creation_of_Adam_(cropped).jpg' },
  { id: 'david', it: 'Il David', who: 'Michelangelo, 1501–1504', where: 'Firenze, Galleria dell’Accademia', art: 'scultura', lic: 'Photo: Korido, CC BY-SA 4.0 (shown in black and white)', page: C + 'David_05.jpg' },
  { id: 'cena', it: 'L’Ultima Cena', who: 'Leonardo da Vinci, 1495–1498', where: 'Milano, Santa Maria delle Grazie', art: 'pittura', city: 'milano', lic: 'Public domain', page: C + 'The_Last_Supper_-_Leonardo_Da_Vinci_-_High_Resolution_32x16.jpg' },
  { id: 'primavera', it: 'La Primavera', who: 'Sandro Botticelli, c. 1480', where: 'Firenze, Galleria degli Uffizi', art: 'pittura', lic: 'Public domain', page: C + 'Botticelli-primavera.jpg' },
  { id: 'giustiniano', it: 'Giustiniano e il suo corteo', who: 'Mosaico, VI secolo', where: 'Ravenna, Basilica di San Vitale', art: 'mosaico', city: 'ravenna', lic: 'Public domain', page: C + 'Meister_von_San_Vitale_in_Ravenna_003.jpg' },
  { id: 'giuda', it: 'Il bacio di Giuda', who: 'Giotto, c. 1305', where: 'Padova, Cappella degli Scrovegni', art: 'pittura', city: 'padova', lic: 'Public domain', page: C + 'Giotto_-_Scrovegni_-_-31-_-_Kiss_of_Judas.jpg' },
  { id: 'atene', it: 'La scuola di Atene', who: 'Raffaello, 1509–1511', where: 'Città del Vaticano, Stanze di Raffaello', art: 'pittura', lic: 'Public domain', page: C + '%22The_School_of_Athens%22_by_Raffaello_Sanzio_da_Urbino.jpg' },
  { id: 'bacco', it: 'Bacco', who: 'Caravaggio, c. 1596', where: 'Firenze, Galleria degli Uffizi', art: 'pittura', lic: 'Public domain', page: C + 'Caravaggio_-_Bacco_adolescente_-_Google_Art_Project.jpg' },
  { id: 'urbino', it: 'La Venere di Urbino', who: 'Tiziano, 1538', where: 'Firenze, Galleria degli Uffizi', art: 'pittura', lic: 'Public domain', page: C + 'Tiziano_-_Venere_di_Urbino_-_Google_Art_Project.jpg' },
  { id: 'leonardo', it: 'Autoritratto', who: 'Leonardo da Vinci (attributed), c. 1512', where: 'Torino, Biblioteca Reale', art: 'pittura', city: 'torino', lic: 'Public domain', page: C + 'Leonardo_self.jpg' },
  { id: 'vesuvio', it: 'Il Vesuvio in eruzione', who: 'Joseph Wright of Derby, c. 1776–1780', where: 'Napoli e il suo golfo', art: 'pittura', city: 'napoli', lic: 'Public domain', page: C + 'Joseph_Wright_of_Derby_-_Vesuvius_in_Eruption,_with_a_View_over_the_Islands_in_the_Bay_of_Naples_-_Google_Art_Project.jpg' },
  { id: 'colosseo', it: 'Il Colosseo', who: 'Anfiteatro Flavio, 70–80 d.C.', where: 'Roma', art: 'architettura', lic: 'Photo: Wilfredor, CC0', page: C + 'Colosseum_of_Rome_and_Roman_forum.jpg' },
];
export const byCity = Object.fromEntries(ARTWORKS.filter(a => a.city).map(a => [a.city, a]));

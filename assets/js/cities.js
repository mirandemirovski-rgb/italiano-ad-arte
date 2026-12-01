// The fifty scenes of the course. Each city is taught through one art form;
// the colour of a city is the colour of its art form, so the wall reads as a legend.
export const ARTS = {
  fotografia: { it: 'la fotografia', en: 'photography', bg: '#2B57D6', fg: '#F1F4FF' },
  cinema: { it: 'il cinema', en: 'cinema', bg: '#E2402A', fg: '#FFF1EC' },
  letteratura: { it: 'la letteratura', en: 'literature', bg: '#1E6A4F', fg: '#EAF6F0' },
  poesia: { it: 'la poesia', en: 'poetry', bg: '#A9C6EC', fg: '#11264A' },
  teatro: { it: 'il teatro', en: 'theatre', bg: '#5A2D86', fg: '#F3ECFB' },
  architettura: { it: 'l’architettura', en: 'architecture', bg: '#D9CCB3', fg: '#2D2414' },
  musica: { it: 'la musica', en: 'music', bg: '#F3C22F', fg: '#2B2203' },
  opera: { it: 'l’opera', en: 'opera', bg: '#8B1A2C', fg: '#FBE9EC' },
  design: { it: 'il design', en: 'design', bg: '#161616', fg: '#F4F2ED' },
  moda: { it: 'la moda', en: 'fashion', bg: '#C9BBF1', fg: '#2A1D57' },
  scultura: { it: 'la scultura', en: 'sculpture', bg: '#B8BDB7', fg: '#1C201C' },
  contemporanea: { it: 'l’arte contemporanea', en: 'contemporary art', bg: '#00A88F', fg: '#EFFFFB' },
  pittura: { it: 'la pittura', en: 'painting', bg: '#F2A7BB', fg: '#4A1424' },
  mosaico: { it: 'il mosaico', en: 'mosaic', bg: '#C8972B', fg: '#2B1E02' },
};

// [id, city, art, why (one line, English), test?]
const L = [
  // A1 · Northern Italy
  ['aosta', 'Aosta', 'fotografia', 'Alpine light, a Roman arch and your first snapshots.'],
  ['torino', 'Torino', 'cinema', 'The National Cinema Museum lives inside the Mole Antonelliana.'],
  ['alba', 'Alba', 'letteratura', 'The hills of Beppe Fenoglio’s novels.'],
  ['asti', 'Asti', 'teatro', 'Home town of the playwright Vittorio Alfieri.'],
  ['cuneo', 'Cuneo', 'architettura', 'Kilometres of arcades, made for walking in the rain.', 'A1.1'],
  ['genova', 'Genova', 'musica', 'The city of the great cantautori.'],
  ['cinqueterre', 'Cinque Terre', 'poesia', 'The coast of Eugenio Montale’s poems.'],
  ['milano', 'Milano', 'design', 'Every April the world comes for the Salone del Mobile.'],
  ['como', 'Como', 'moda', 'Silk from Como dresses the great fashion houses.'],
  ['bergamo', 'Bergamo', 'opera', 'Birthplace of the composer Gaetano Donizetti.'],
  ['brescia', 'Brescia', 'scultura', 'The bronze Vittoria Alata, a Roman masterpiece.', 'A1.2'],
  ['bolzano', 'Bolzano', 'contemporanea', 'Museion: contemporary art between two languages.'],
  ['trento', 'Trento', 'architettura', 'The MUSE science museum, designed by Renzo Piano.'],
  ['verona', 'Verona', 'opera', 'Summer opera under the stars in the Roman Arena.'],
  ['trieste', 'Trieste', 'letteratura', 'The cafés of Svevo, Saba and Joyce.'],
  ['padova', 'Padova', 'pittura', 'Giotto’s blue sky in the Scrovegni Chapel.', 'A1'],
  // A2 · from the Venetian lagoon to central Italy
  ['venezia', 'Venezia', 'contemporanea', 'The Biennale turns the city into a gallery.'],
  ['ferrara', 'Ferrara', 'pittura', 'Where de Chirico imagined metaphysical squares.'],
  ['bologna', 'Bologna', 'musica', 'A UNESCO City of Music.'],
  ['parma', 'Parma', 'opera', 'Verdi’s land and the Teatro Regio.'],
  ['ravenna', 'Ravenna', 'mosaico', 'Golden mosaics, fifteen centuries old.'],
  ['modena', 'Modena', 'design', 'Engines and curves: Italian car design.', 'A2.1'],
  ['firenze', 'Firenze', 'pittura', 'Botticelli’s Venus at the Uffizi.'],
  ['pisa', 'Pisa', 'architettura', 'A tower, a cathedral and a famous lean.'],
  ['lucca', 'Lucca', 'opera', 'Giacomo Puccini was born here.'],
  ['siena', 'Siena', 'pittura', 'Lorenzetti’s frescoes of good government.'],
  ['arezzo', 'Arezzo', 'cinema', 'A set of the Oscar-winning “La vita è bella”.', 'A2.2'],
  ['perugia', 'Perugia', 'musica', 'Every July, Umbria Jazz fills the streets.'],
  ['assisi', 'Assisi', 'pittura', 'Giotto’s frescoes for Saint Francis.'],
  ['urbino', 'Urbino', 'pittura', 'The Renaissance city where Raphael was born.'],
  ['ancona', 'Ancona', 'musica', 'Accordions from nearby Castelfidardo.'],
  ['laquila', 'L’Aquila', 'architettura', 'A city rebuilding its churches and palaces.'],
  ['pescara', 'Pescara', 'letteratura', 'Birthplace of Gabriele D’Annunzio and Ennio Flaiano.', 'A2'],
  // B1 · Rome, the South and the islands
  ['roma', 'Roma', 'cinema', 'Cinecittà, the dream factory.'],
  ['tivoli', 'Tivoli', 'architettura', 'The fountains of Villa d’Este.'],
  ['campobasso', 'Campobasso', 'scultura', 'The Misteri: living sculptures that walk the streets.'],
  ['napoli', 'Napoli', 'musica', 'The Neapolitan song, known all over the world.'],
  ['amalfi', 'Amalfi', 'fotografia', 'The most photographed coast in Italy.'],
  ['salerno', 'Salerno', 'contemporanea', 'Luci d’Artista: the city as a work of light.', 'B1.1'],
  ['bari', 'Bari', 'teatro', 'The Teatro Petruzzelli, reborn after the fire.'],
  ['alberobello', 'Alberobello', 'architettura', 'The white trulli with their stone roofs.'],
  ['lecce', 'Lecce', 'scultura', 'Baroque carved in soft golden stone.'],
  ['matera', 'Matera', 'cinema', 'The Sassi, a film set for half the world.'],
  ['reggio', 'Reggio Calabria', 'scultura', 'The Riace Bronzes, found in the sea.'],
  ['cosenza', 'Cosenza', 'contemporanea', 'An open-air museum along the main street.', 'B1.2'],
  ['palermo', 'Palermo', 'teatro', 'The Opera dei Pupi, puppet theatre and UNESCO heritage.'],
  ['siracusa', 'Siracusa', 'teatro', 'Greek tragedy in a theatre 2,500 years old.'],
  ['catania', 'Catania', 'opera', 'Vincenzo Bellini’s city.'],
  ['cagliari', 'Cagliari', 'musica', 'The ancient sound of the launeddas.'],
  ['nuoro', 'Nuoro', 'letteratura', 'Grazia Deledda, Nobel Prize in Literature.', 'B1'],
];

const LL = {"aosta": [7.32, 45.74], "torino": [7.69, 45.07], "alba": [8.03, 44.7], "asti": [8.21, 44.9], "cuneo": [7.55, 44.39], "genova": [8.95, 44.41], "cinqueterre": [9.71, 44.13], "milano": [9.19, 45.46], "como": [9.09, 45.81], "bergamo": [9.67, 45.7], "brescia": [10.22, 45.54], "bolzano": [11.35, 46.5], "trento": [11.12, 46.07], "verona": [10.99, 45.44], "trieste": [13.77, 45.65], "padova": [11.88, 45.41], "venezia": [12.33, 45.44], "ferrara": [11.62, 44.84], "bologna": [11.34, 44.49], "parma": [10.33, 44.8], "ravenna": [12.2, 44.42], "modena": [10.93, 44.65], "firenze": [11.26, 43.77], "pisa": [10.4, 43.72], "lucca": [10.5, 43.84], "siena": [11.33, 43.32], "arezzo": [11.88, 43.46], "perugia": [12.39, 43.11], "assisi": [12.61, 43.07], "urbino": [12.64, 43.73], "ancona": [13.52, 43.62], "laquila": [13.4, 42.35], "pescara": [14.21, 42.46], "roma": [12.5, 41.9], "tivoli": [12.8, 41.96], "campobasso": [14.66, 41.56], "napoli": [14.27, 40.85], "amalfi": [14.6, 40.63], "salerno": [14.77, 40.68], "bari": [16.87, 41.12], "alberobello": [17.24, 40.78], "lecce": [18.17, 40.35], "matera": [16.6, 40.67], "reggio": [15.65, 38.11], "cosenza": [16.25, 39.3], "palermo": [13.36, 38.12], "siracusa": [15.29, 37.08], "catania": [15.09, 37.5], "cagliari": [9.11, 39.22], "nuoro": [9.33, 40.32]};

const ROMAN = (n) => { const m = [[50, 'L'], [40, 'XL'], [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']]; let s = ''; for (const [v, r] of m) while (n >= v) { s += r; n -= v; } return s; };


export const CITIES = L.map(([id, name, art, why, test], i) => ({
  id, name, art, why, test: test || null, n: i + 1, roman: ROMAN(i + 1), lon: LL[id][0], lat: LL[id][1],
  level: i < 16 ? 'A1' : i < 33 ? 'A2' : 'B1',
  open: id === 'aosta',
}));

export const LEVELS = [
  { id: 'A1', it: 'Livello A1', en: 'Northern Italy · first contact', from: 1, to: 16 },
  { id: 'A2', it: 'Livello A2', en: 'From the Venetian lagoon to central Italy', from: 17, to: 33 },
  { id: 'B1', it: 'Livello B1', en: 'Rome, the South and the islands', from: 34, to: 50 },
];

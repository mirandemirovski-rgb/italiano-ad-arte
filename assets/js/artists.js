// "Lo sapevi?" — every city's links to art, people, music and cinema.
// art: the artist whose touch colours the city photo (any country, any century, a true link to the city)
// facts: short true facts for the lessons, about famous Italians (and a few visitors) linked to the city.
// Each fact: [kind, Italian, English]. kind: persona · musica · cinema · arte · storia
export const STORIES = {
  aosta: { art: { who: 'Vittorio Sella', touch: 'sella', it: 'Vittorio Sella fotografa le Alpi con lastre di vetro e una macchina enorme.', en: 'Vittorio Sella photographed the Alps on glass plates with a huge camera.' }, facts: [
    ['cinema', 'Rocco Schiavone, il vicequestore della serie TV, lavora ad Aosta. Ha sempre freddo!', 'Rocco Schiavone, the police chief of the TV series, works in Aosta. He is always cold!'],
    ['persona', 'Sant’Anselmo, grande filosofo, è nato ad Aosta quasi mille anni fa.', 'Saint Anselm, a great philosopher, was born in Aosta almost a thousand years ago.']] },
  torino: { art: { who: 'Giovanni Pastrone', touch: 'cabiria', it: 'A Torino nasce “Cabiria” (1914), un grande film muto. La macchina da presa si muove sul carrello.', en: '“Cabiria” (1914), a great silent film, was made in Turin. The camera moves on a dolly.' }, facts: [
    ['cinema', 'Nella Mole Antonelliana c’è il Museo Nazionale del Cinema.', 'The National Cinema Museum is inside the Mole Antonelliana.'],
    ['persona', 'Primo Levi, scrittore, è nato e ha vissuto a Torino.', 'Primo Levi, the writer, was born and lived in Turin.'],
    ['musica', 'Rita Pavone e Fred Buscaglione sono nati a Torino.', 'Rita Pavone and Fred Buscaglione were born in Turin.']] },
  alba: { art: { who: 'Pinot Gallizio', touch: 'gallizio', it: 'Pinot Gallizio è di Alba. Fa la “pittura industriale”: quadri lunghi molti metri, venduti al metro.', en: 'Pinot Gallizio was from Alba. He made “industrial painting”: canvases many metres long, sold by the metre.' }, facts: [
    ['persona', 'Beppe Fenoglio, scrittore, è nato ad Alba.', 'Beppe Fenoglio, the writer, was born in Alba.'],
    ['storia', 'La Nutella nasce ad Alba, nella fabbrica Ferrero.', 'Nutella was born in Alba, in the Ferrero factory.']] },
  asti: { art: { who: 'Il Palio di Asti', touch: 'miniatura', it: 'Il Palio di Asti è una corsa di cavalli antichissima. Il premio è un drappo dipinto.', en: 'The Palio of Asti is a very old horse race. The prize is a painted banner.' }, facts: [
    ['musica', 'Paolo Conte è nato ad Asti. Ha scritto “Azzurro”.', 'Paolo Conte was born in Asti. He wrote “Azzurro”.'],
    ['persona', 'Vittorio Alfieri, poeta di teatro, è nato ad Asti.', 'Vittorio Alfieri, the playwright, was born in Asti.']] },
  cuneo: { art: { who: 'Giuseppe Penone', touch: 'penone', it: 'Giuseppe Penone è nato vicino a Cuneo. Nei suoi lavori gli alberi diventano scultura.', en: 'Giuseppe Penone was born near Cuneo. In his work, trees become sculpture.' }, facts: [
    ['persona', 'Cesare Pavese, scrittore, è nato in provincia di Cuneo, tra le colline delle Langhe.', 'Cesare Pavese, the writer, was born in the province of Cuneo, in the Langhe hills.']] },
  genova: { art: { who: 'Pieter Paul Rubens', touch: 'rubens', it: 'Rubens ama Genova e pubblica un libro sui suoi palazzi.', en: 'Rubens loved Genoa and published a book about its palaces.' }, facts: [
    ['musica', 'Paolo Conte canta la città in “Genova per noi”.', 'Paolo Conte sings about the city in “Genova per noi”.'],
    ['musica', 'Fabrizio De André e Ivano Fossati sono nati a Genova. Via del Campo è una strada della città.', 'Fabrizio De André and Ivano Fossati were born in Genoa. Via del Campo is a street in the city.'],
    ['musica', 'Niccolò Paganini, il violinista più famoso, è nato a Genova.', 'Niccolò Paganini, the most famous violinist, was born in Genoa.'],
    ['cinema', 'Paolo Villaggio, il ragionier Fantozzi, è nato a Genova.', 'Paolo Villaggio, the accountant Fantozzi, was born in Genoa.']] },
  cinqueterre: { art: { who: 'Telemaco Signorini', touch: 'macchiaioli', it: 'Signorini dipinge Riomaggiore a “macchie” di colore, con la luce del mare.', en: 'Signorini painted Riomaggiore in “patches” of colour, in the sea light.' }, facts: [
    ['persona', 'Eugenio Montale passa le estati a Monterosso. Il mare è nelle sue poesie.', 'Eugenio Montale spent his summers in Monterosso. The sea is in his poems.'],
    ['cinema', 'Il film Pixar “Luca” si ispira alle Cinque Terre.', 'The Pixar film “Luca” is inspired by the Cinque Terre.']] },
  milano: { art: { who: 'Umberto Boccioni', touch: 'futurismo', it: 'In “La città che sale” Boccioni dipinge Milano che cresce: cavalli, cantieri, velocità.', en: 'In “The City Rises” Boccioni painted Milan growing: horses, building sites, speed.' }, facts: [
    ['musica', 'Lucio Dalla scrive una canzone che si chiama “Milano”.', 'Lucio Dalla wrote a song called “Milano”.'],
    ['musica', 'Il Teatro alla Scala è il tempio dell’opera.', 'La Scala is the temple of opera.'],
    ['musica', 'Adriano Celentano, Giorgio Gaber ed Enzo Jannacci sono nati a Milano.', 'Adriano Celentano, Giorgio Gaber and Enzo Jannacci were born in Milan.'],
    ['persona', 'Alessandro Manzoni, l’autore dei “Promessi sposi”, è nato a Milano.', 'Alessandro Manzoni, author of “The Betrothed”, was born in Milan.']] },
  como: { art: { who: 'Antonio Sant’Elia', touch: 'santelia', it: 'Sant’Elia è di Como. Disegna la città del futuro, con torri e ascensori di vetro.', en: 'Sant’Elia was from Como. He drew the city of the future, with towers and glass lifts.' }, facts: [
    ['persona', 'Alessandro Volta è di Como. Ha inventato la pila: il “volt” porta il suo nome.', 'Alessandro Volta was from Como. He invented the battery: the “volt” is named after him.'],
    ['cinema', 'Sul lago di Como girano “Star Wars II” e “Casino Royale”.', '“Star Wars II” and “Casino Royale” were filmed on Lake Como.']] },
  bergamo: { art: { who: 'Lorenzo Lotto', touch: 'lotto', it: 'Lorenzo Lotto vive a Bergamo per dodici anni e dipinge colori vivissimi.', en: 'Lorenzo Lotto lived in Bergamo for twelve years and painted very bright colours.' }, facts: [
    ['musica', 'Gaetano Donizetti, compositore d’opera, è nato a Bergamo.', 'Gaetano Donizetti, the opera composer, was born in Bergamo.']] },
  cremona: { art: { who: 'Antonio Stradivari', touch: 'stradivari', it: 'A Cremona Stradivari costruisce i violini più famosi del mondo.', en: 'In Cremona Stradivari made the most famous violins in the world.' }, facts: [
    ['musica', 'Mina, la grande voce italiana, cresce a Cremona.', 'Mina, the great Italian voice, grew up in Cremona.'],
    ['musica', 'Claudio Monteverdi, padre dell’opera, è nato a Cremona.', 'Claudio Monteverdi, father of opera, was born in Cremona.'],
    ['cinema', 'Ugo Tognazzi, attore, è nato a Cremona. “Chiamami col tuo nome” è girato a Crema, in provincia.', 'Ugo Tognazzi, the actor, was born in Cremona. “Call Me by Your Name” was filmed in Crema, in the province.']] },
  bolzano: { art: { who: 'Guercino', touch: 'guercino', it: 'Nella chiesa dei Domenicani di Bolzano c’è una pala del Guercino.', en: 'The Dominican church in Bolzano holds an altarpiece by Guercino.' }, facts: [
    ['storia', 'A Bolzano c’è Ötzi, l’uomo del ghiaccio: ha più di 5000 anni.', 'Bolzano is home to Ötzi, the Iceman: he is over 5,000 years old.'],
    ['persona', 'Reinhold Messner, il grande alpinista, è nato vicino a Bolzano.', 'Reinhold Messner, the great climber, was born near Bolzano.']] },
  trento: { art: { who: 'Albrecht Dürer', touch: 'durer', it: 'Dürer passa da Trento in viaggio verso Venezia e la dipinge ad acquerello.', en: 'Dürer passed through Trento on his way to Venice and painted it in watercolour.' }, facts: [
    ['cinema', 'Anna Proclemer, grande attrice di teatro, è nata a Trento.', 'Anna Proclemer, a great stage actress, was born in Trento.']] },
  verona: { art: { who: 'Paolo Veronese', touch: 'veronese', it: 'Paolo Caliari nasce a Verona: per questo lo chiamano “il Veronese”.', en: 'Paolo Caliari was born in Verona: that is why he is called “Veronese”.' }, facts: [
    ['musica', 'Ogni estate c’è l’opera all’Arena, dal 1913.', 'Every summer there is opera in the Arena, since 1913.'],
    ['persona', 'Emilio Salgari, il papà di Sandokan, è nato a Verona.', 'Emilio Salgari, creator of Sandokan, was born in Verona.'],
    ['cinema', 'Romeo e Giulietta vivono a Verona. Il film “Letters to Juliet” è girato qui.', 'Romeo and Juliet live in Verona. The film “Letters to Juliet” was shot here.']] },
  trieste: { art: { who: 'Leonor Fini', touch: 'fini', it: 'Leonor Fini cresce a Trieste e poi a Parigi dipinge sogni surrealisti.', en: 'Leonor Fini grew up in Trieste, then painted surrealist dreams in Paris.' }, facts: [
    ['persona', 'Italo Svevo è nato a Trieste. James Joyce vive qui per molti anni.', 'Italo Svevo was born in Trieste. James Joyce lived here for many years.'],
    ['persona', 'Umberto Saba, poeta, ha una libreria a Trieste.', 'Umberto Saba, the poet, had a bookshop in Trieste.']] },
  padova: { art: { who: 'Giotto', touch: 'giotto', it: 'Nella Cappella degli Scrovegni Giotto dipinge un cielo blu pieno di stelle d’oro.', en: 'In the Scrovegni Chapel Giotto painted a blue sky full of gold stars.' }, facts: [
    ['persona', 'Galileo Galilei insegna all’Università di Padova per diciotto anni.', 'Galileo Galilei taught at the University of Padua for eighteen years.']] },
  venezia: { art: { who: 'Claude Monet', touch: 'monet', it: 'Monet arriva a Venezia nel 1908 e dipinge la luce sull’acqua.', en: 'Monet came to Venice in 1908 and painted the light on the water.' }, facts: [
    ['musica', 'Anche Guccini ha una canzone che si chiama “Venezia”.', 'Guccini also has a song called “Venezia”.'],
    ['cinema', 'La Mostra del Cinema di Venezia è il festival di cinema più antico del mondo (1932).', 'The Venice Film Festival is the oldest film festival in the world (1932).'],
    ['musica', 'Antonio Vivaldi, quello delle “Quattro stagioni”, è nato a Venezia.', 'Antonio Vivaldi, of “The Four Seasons”, was born in Venice.'],
    ['persona', 'Anche Marco Polo, Carlo Goldoni e Casanova sono veneziani.', 'Marco Polo, Carlo Goldoni and Casanova were Venetian too.']] },
  ferrara: { art: { who: 'Giorgio de Chirico', touch: 'dechirico', it: 'A Ferrara de Chirico dipinge “Le muse inquietanti”, con il Castello Estense.', en: 'In Ferrara de Chirico painted “The Disquieting Muses”, with the Este Castle.' }, facts: [
    ['cinema', 'Michelangelo Antonioni, regista, è nato a Ferrara.', 'Michelangelo Antonioni, the director, was born in Ferrara.'],
    ['cinema', '“Il giardino dei Finzi-Contini” di De Sica racconta Ferrara.', 'De Sica’s “The Garden of the Finzi-Continis” tells a Ferrara story.']] },
  bologna: { art: { who: 'Giorgio Morandi', touch: 'morandi', it: 'Morandi vive tutta la vita a Bologna e dipinge bottiglie in silenzio.', en: 'Morandi lived his whole life in Bologna, quietly painting bottles.' }, facts: [
    ['musica', 'Francesco Guccini vive a Bologna e le dedica la canzone “Bologna”.', 'Francesco Guccini lived in Bologna and dedicated the song “Bologna” to it.'],
    ['musica', 'Lucio Dalla è nato a Bologna. Gianni Morandi in provincia.', 'Lucio Dalla was born in Bologna, Gianni Morandi in its province.'],
    ['persona', 'Guglielmo Marconi, l’inventore della radio, è nato a Bologna.', 'Guglielmo Marconi, inventor of the radio, was born in Bologna.'],
    ['cinema', 'Pier Paolo Pasolini è nato a Bologna.', 'Pier Paolo Pasolini was born in Bologna.']] },
  parma: { art: { who: 'Parmigianino', touch: 'parmigianino', it: 'Il suo nome viene da Parma. La sua Madonna ha un collo lunghissimo.', en: 'His name comes from Parma. His Madonna has a very long neck.' }, facts: [
    ['musica', 'Giuseppe Verdi nasce vicino a Parma. Arturo Toscanini nasce in città.', 'Giuseppe Verdi was born near Parma. Arturo Toscanini was born in the city.'],
    ['cinema', 'Bernardo Bertolucci, regista di “Novecento”, è nato a Parma.', 'Bernardo Bertolucci, director of “1900”, was born in Parma.']] },
  ravenna: { art: { who: 'Gustav Klimt', touch: 'klimt', it: 'Klimt vede i mosaici d’oro di Ravenna nel 1903. Poi nasce il suo “periodo d’oro”.', en: 'Klimt saw the gold mosaics of Ravenna in 1903. Then came his “golden period”.' }, facts: [
    ['persona', 'Dante Alighieri muore a Ravenna. La sua tomba è qui.', 'Dante Alighieri died in Ravenna. His tomb is here.'],
    ['cinema', 'Antonioni gira a Ravenna “Il deserto rosso”.', 'Antonioni filmed “Red Desert” in Ravenna.']] },
  modena: { art: { who: 'Luigi Ghirri', touch: 'ghirri', it: 'Luigi Ghirri vive a Modena e fotografa le cose di ogni giorno con colori leggeri.', en: 'Luigi Ghirri lived in Modena and photographed everyday things in soft colours.' }, facts: [
    ['musica', 'Luciano Pavarotti è nato a Modena. Vasco Rossi in provincia, a Zocca.', 'Luciano Pavarotti was born in Modena. Vasco Rossi in its province, in Zocca.'],
    ['persona', 'Enzo Ferrari è nato a Modena.', 'Enzo Ferrari was born in Modena.']] },
  firenze: { art: { who: 'Sandro Botticelli', touch: 'botticelli', it: 'La “Nascita di Venere” di Botticelli è agli Uffizi.', en: 'Botticelli’s “Birth of Venus” is in the Uffizi.' }, facts: [
    ['persona', 'Dante è nato a Firenze. Anche Carlo Collodi, il papà di Pinocchio.', 'Dante was born in Florence. So was Carlo Collodi, the father of Pinocchio.'],
    ['cinema', '“Camera con vista” è girato a Firenze.', '“A Room with a View” was filmed in Florence.']] },
  pisa: { art: { who: 'Keith Haring', touch: 'haring', it: 'A Pisa Keith Haring dipinge “Tuttomondo”, il suo ultimo grande murale.', en: 'In Pisa Keith Haring painted “Tuttomondo”, his last big mural.' }, facts: [
    ['persona', 'Galileo Galilei è nato a Pisa.', 'Galileo Galilei was born in Pisa.'],
    ['musica', 'Andrea Bocelli è nato in provincia di Pisa.', 'Andrea Bocelli was born in the province of Pisa.']] },
  lucca: { art: { who: 'John Ruskin', touch: 'ruskin', it: 'A Lucca Ruskin disegna la tomba di Ilaria del Carretto e se ne innamora.', en: 'In Lucca Ruskin drew the tomb of Ilaria del Carretto and fell in love with it.' }, facts: [
    ['musica', 'Giacomo Puccini, l’autore di “Tosca” e “Bohème”, è nato a Lucca.', 'Giacomo Puccini, composer of “Tosca” and “La Bohème”, was born in Lucca.']] },
  siena: { art: { who: 'Ambrogio Lorenzetti', touch: 'lorenzetti', it: 'Nel Palazzo Pubblico Lorenzetti dipinge il “Buon Governo”: una città felice.', en: 'In the Palazzo Pubblico Lorenzetti painted “Good Government”: a happy city.' }, facts: [
    ['musica', 'Gianna Nannini è nata a Siena.', 'Gianna Nannini was born in Siena.'],
    ['cinema', 'James Bond corre sui tetti durante il Palio in “Quantum of Solace”.', 'James Bond runs over the roofs during the Palio in “Quantum of Solace”.']] },
  arezzo: { art: { who: 'Giorgio Vasari', touch: 'vasari', it: 'Vasari nasce ad Arezzo. Scrive le vite degli artisti: è il primo storico dell’arte.', en: 'Vasari was born in Arezzo. He wrote the lives of the artists: the first art historian.' }, facts: [
    ['cinema', '“La vita è bella” di Roberto Benigni è girato ad Arezzo. Benigni è nato in provincia.', 'Roberto Benigni’s “Life Is Beautiful” was filmed in Arezzo. Benigni was born in the province.'],
    ['musica', 'Guido d’Arezzo inventa i nomi delle note: do, re, mi…', 'Guido of Arezzo invented the names of the notes: do, re, mi…'],
    ['persona', 'Francesco Petrarca è nato ad Arezzo.', 'Francesco Petrarca was born in Arezzo.']] },
  perugia: { art: { who: 'Perugino', touch: 'perugino', it: 'Il suo nome viene da Perugia. Nel Collegio del Cambio dipinge paesaggi dolci.', en: 'His name comes from Perugia. In the Collegio del Cambio he painted gentle landscapes.' }, facts: [
    ['musica', 'Ogni estate Perugia suona con Umbria Jazz, dal 1973.', 'Every summer Perugia plays Umbria Jazz, since 1973.'],
    ['cinema', 'Filippo Timi, attore, è nato a Perugia.', 'Filippo Timi, the actor, was born in Perugia.']] },
  assisi: { art: { who: 'Cimabue', touch: 'cimabue', it: 'Nella Basilica di San Francesco ci sono gli affreschi di Cimabue.', en: 'The Basilica of St Francis holds Cimabue’s frescoes.' }, facts: [
    ['persona', 'San Francesco scrive il “Cantico delle creature”, una delle prime poesie in italiano.', 'Saint Francis wrote the “Canticle of the Creatures”, one of the first poems in Italian.'],
    ['cinema', 'Zeffirelli racconta Francesco in “Fratello sole, sorella luna”.', 'Zeffirelli told Francis’s story in “Brother Sun, Sister Moon”.']] },
  urbino: { art: { who: 'Piero della Francesca', touch: 'piero', it: 'A Urbino c’è la “Flagellazione” di Piero: luce chiara e geometria perfetta.', en: 'Urbino holds Piero’s “Flagellation”: clear light and perfect geometry.' }, facts: [
    ['persona', 'Raffaello è nato a Urbino. La sua casa è un museo.', 'Raphael was born in Urbino. His house is a museum.']] },
  ancona: { art: { who: 'Tiziano', touch: 'tiziano', it: 'Tiziano dipinge per Ancona la “Pala Gozzi”.', en: 'Titian painted the “Gozzi Altarpiece” for Ancona.' }, facts: [
    ['cinema', 'Virna Lisi, attrice, è nata ad Ancona.', 'Virna Lisi, the actress, was born in Ancona.']] },
  laquila: { art: { who: 'Raffaello', touch: 'raffaello', it: 'Raffaello dipinge la “Visitazione” per una chiesa dell’Aquila.', en: 'Raphael painted the “Visitation” for a church in L’Aquila.' }, facts: [
    ['persona', 'Ignazio Silone, l’autore di “Fontamara”, è nato in provincia dell’Aquila.', 'Ignazio Silone, author of “Fontamara”, was born in the province of L’Aquila.']] },
  pescara: { art: { who: 'Francesco Paolo Michetti', touch: 'michetti', it: 'Michetti, amico di D’Annunzio, dipinge la gente e le feste d’Abruzzo.', en: 'Michetti, a friend of D’Annunzio, painted the people and festivals of Abruzzo.' }, facts: [
    ['persona', 'Gabriele D’Annunzio è nato a Pescara. La sua casa è un museo.', 'Gabriele D’Annunzio was born in Pescara. His house is a museum.'],
    ['cinema', 'Ennio Flaiano, nato a Pescara, scrive “La dolce vita” con Fellini.', 'Ennio Flaiano, born in Pescara, wrote “La dolce vita” with Fellini.']] },
  roma: { art: { who: 'Federico Fellini', touch: 'fellini', it: 'Nella “Dolce vita” Anita Ekberg entra nella Fontana di Trevi.', en: 'In “La dolce vita” Anita Ekberg steps into the Trevi Fountain.' }, facts: [
    ['cinema', '“Roma città aperta” di Rossellini (1945) apre il neorealismo.', 'Rossellini’s “Rome, Open City” (1945) began Neorealism.'],
    ['cinema', 'Alberto Sordi e Anna Magnani sono romani. A Roma c’è Cinecittà.', 'Alberto Sordi and Anna Magnani were Roman. Cinecittà is in Rome.'],
    ['musica', 'Ennio Morricone, il maestro delle colonne sonore, è nato a Roma.', 'Ennio Morricone, the master of film scores, was born in Rome.']] },
  tivoli: { art: { who: 'Jean-Honoré Fragonard', touch: 'fragonard', it: 'Fragonard disegna i giardini di Villa d’Este con la sanguigna, una matita rossa.', en: 'Fragonard drew the gardens of Villa d’Este in red chalk.' }, facts: [
    ['storia', 'L’imperatore Adriano costruisce qui la sua villa, Villa Adriana.', 'The emperor Hadrian built his villa here, Villa Adriana.'],
    ['musica', 'Franz Liszt vive a Villa d’Este e scrive musica sulle sue fontane.', 'Franz Liszt lived at Villa d’Este and wrote music about its fountains.']] },
  campobasso: { art: { who: 'Paolo Saverio Di Zinno', touch: 'dizinno', it: 'Di Zinno inventa i “Misteri”: macchine dove le persone sembrano volare.', en: 'Di Zinno invented the “Misteri”: machines where people seem to fly.' }, facts: [
    ['musica', 'Fred Bongusto, il cantante di “Una rotonda sul mare”, è nato a Campobasso.', 'Fred Bongusto, the singer of “Una rotonda sul mare”, was born in Campobasso.']] },
  napoli: { art: { who: 'Andy Warhol', touch: 'warhol', it: 'Andy Warhol dipinge il Vesuvio in colori pop per una mostra a Napoli.', en: 'Andy Warhol painted Vesuvius in pop colours for a show in Naples.' }, facts: [
    ['musica', 'Pino Daniele canta la sua città in “Napule è”.', 'Pino Daniele sings about his city in “Napule è”.'],
    ['cinema', 'Totò, il principe della risata, è nato a Napoli. Anche Eduardo De Filippo.', 'Totò, the prince of laughter, was born in Naples. So was Eduardo De Filippo.'],
    ['musica', 'Enrico Caruso e Pino Daniele sono nati a Napoli.', 'Enrico Caruso and Pino Daniele were born in Naples.']] },
  amalfi: { art: { who: 'J. M. W. Turner', touch: 'turner', it: 'Nel 1819 Turner disegna Amalfi dal mare.', en: 'In 1819 Turner drew Amalfi from the sea.' }, facts: [
    ['persona', 'Nel 1879, in un hotel di Amalfi, Ibsen scrive “Casa di bambola”.', 'In 1879, in a hotel in Amalfi, Ibsen wrote “A Doll’s House”.'],
    ['musica', 'Sopra Amalfi, a Ravello, Wagner trova il giardino magico del suo “Parsifal”.', 'Above Amalfi, in Ravello, Wagner found the magic garden of his “Parsifal”.']] },
  salerno: { art: { who: 'Luci d’Artista', touch: 'luci', it: 'Ogni inverno Salerno si accende con le Luci d’Artista.', en: 'Every winter Salerno lights up with the Luci d’Artista.' }, facts: [
    ['storia', 'La Scuola Medica Salernitana è una delle prime scuole di medicina d’Europa.', 'The Salerno Medical School was one of the first medical schools in Europe.'],
    ['persona', 'Alfonso Gatto, poeta, è nato a Salerno.', 'Alfonso Gatto, the poet, was born in Salerno.']] },
  bari: { art: { who: 'Giuseppe De Nittis', touch: 'denittis', it: 'De Nittis nasce vicino a Bari e diventa famoso a Parigi con gli impressionisti.', en: 'De Nittis was born near Bari and became famous in Paris with the Impressionists.' }, facts: [
    ['musica', 'Domenico Modugno, “Nel blu dipinto di blu”, è nato a Polignano a Mare, vicino a Bari.', 'Domenico Modugno, of “Nel blu dipinto di blu”, was born in Polignano a Mare, near Bari.']] },
  alberobello: { art: { who: 'M. C. Escher', touch: 'escher', it: 'Anche Escher, il maestro delle illusioni, disegna un trullo di Alberobello.', en: 'Escher, the master of illusions, also drew a trullo in Alberobello.' }, facts: [
    ['cinema', 'Checco Zalone gira tra i trulli “Che bella giornata”.', 'Checco Zalone filmed “Che bella giornata” among the trulli.']] },
  lecce: { art: { who: 'Giuseppe Zimbalo', touch: 'zimbalo', it: 'Zimbalo scolpisce la pietra di Lecce come un merletto: è il barocco leccese.', en: 'Zimbalo carved Lecce stone like lace: this is Lecce Baroque.' }, facts: [
    ['musica', 'Tito Schipa, grande tenore, è nato a Lecce.', 'Tito Schipa, a great tenor, was born in Lecce.'],
    ['cinema', 'Carmelo Bene, genio del teatro, è nato in provincia di Lecce.', 'Carmelo Bene, a genius of theatre, was born in the province of Lecce.']] },
  matera: { art: { who: 'Pier Paolo Pasolini', touch: 'pasolini', it: 'Pasolini gira a Matera “Il Vangelo secondo Matteo”.', en: 'Pasolini filmed “The Gospel According to Matthew” in Matera.' }, facts: [
    ['cinema', 'Il nonno di Francis Ford Coppola è nato a Bernalda, in provincia di Matera.', 'Francis Ford Coppola’s grandfather was born in Bernalda, in the province of Matera.'],
    ['cinema', 'James Bond corre tra i Sassi in “No Time to Die”.', 'James Bond races through the Sassi in “No Time to Die”.']] },
  reggio: { art: { who: 'I Bronzi di Riace', touch: 'bronzo', it: 'Due guerrieri greci di bronzo dormono nel mare per 2500 anni. Oggi sono a Reggio.', en: 'Two Greek bronze warriors slept in the sea for 2,500 years. Today they are in Reggio.' }, facts: [
    ['musica', 'Mia Martini è nata a Bagnara Calabra, vicino a Reggio. Anche il nome della nostra guida, Mimì, è per lei.', 'Mia Martini was born in Bagnara Calabra, near Reggio. Our guide’s name, Mimì, is for her too.']] },
  cosenza: { art: { who: 'Salvador Dalí', touch: 'dali', it: 'A Cosenza, in Corso Mazzini, c’è il “San Giorgio e il drago” di Dalí.', en: 'In Cosenza, on Corso Mazzini, stands Dalí’s “St George and the Dragon”.' }, facts: [
    ['musica', 'Il cantautore Brunori Sas è nato a Cosenza.', 'The songwriter Brunori Sas was born in Cosenza.']] },
  palermo: { art: { who: 'Pierre-Auguste Renoir', touch: 'renoir', it: 'A Palermo Renoir fa il ritratto di Richard Wagner.', en: 'In Palermo Renoir painted Richard Wagner’s portrait.' }, facts: [
    ['persona', 'Tomasi di Lampedusa, nato a Palermo, scrive “Il Gattopardo”. Visconti ne fa un film.', 'Tomasi di Lampedusa, born in Palermo, wrote “The Leopard”. Visconti made it a film.'],
    ['cinema', 'Giuseppe Tornatore, regista di “Nuovo Cinema Paradiso”, è nato vicino a Palermo.', 'Giuseppe Tornatore, director of “Cinema Paradiso”, was born near Palermo.']] },
  siracusa: { art: { who: 'Caravaggio', touch: 'caravaggio', it: 'A Siracusa Caravaggio dipinge il “Seppellimento di Santa Lucia”.', en: 'In Syracuse Caravaggio painted the “Burial of Saint Lucy”.' }, facts: [
    ['persona', 'Archimede, il genio dell’“Eureka!”, è nato a Siracusa.', 'Archimedes, the genius of “Eureka!”, was born in Syracuse.'],
    ['cinema', 'Tornatore gira “Malèna” a Ortigia.', 'Tornatore filmed “Malèna” in Ortigia.']] },
  catania: { art: { who: 'Edward Lear', touch: 'lear', it: 'Edward Lear, poeta delle filastrocche, disegna Catania e l’Etna.', en: 'Edward Lear, the poet of nonsense rhymes, drew Catania and Etna.' }, facts: [
    ['musica', 'Vincenzo Bellini è nato a Catania. Franco Battiato vicino a Catania.', 'Vincenzo Bellini was born in Catania, Franco Battiato near Catania.'],
    ['persona', 'Giovanni Verga, lo scrittore dei “Malavoglia”, è nato a Catania.', 'Giovanni Verga, author of “The House by the Medlar Tree”, was born in Catania.'],
    ['cinema', 'Fiorello, lo showman, è nato a Catania.', 'Fiorello, the showman, was born in Catania.']] },
  cagliari: { art: { who: 'Maria Lai', touch: 'lai', it: 'Maria Lai studia a Cagliari. La sua arte è fatta di fili che legano le persone.', en: 'Maria Lai studied in Cagliari. Her art is made of threads that tie people together.' }, facts: [
    ['cinema', 'Amedeo Nazzari, divo del cinema italiano, è nato a Cagliari.', 'Amedeo Nazzari, a star of Italian cinema, was born in Cagliari.']] },
  nuoro: { art: { who: 'Costantino Nivola', touch: 'nivola', it: 'A Nuoro la piazza Satta è un’opera di Nivola, con grandi pietre di granito.', en: 'In Nuoro, Piazza Satta is a work by Nivola, with large granite stones.' }, facts: [
    ['persona', 'Grazia Deledda è nata a Nuoro. Nel 1926 vince il Premio Nobel.', 'Grazia Deledda was born in Nuoro. In 1926 she won the Nobel Prize.'],
    ['musica', 'Vicino a Nuoro si canta “a tenore”, con quattro voci.', 'Near Nuoro people sing “a tenore”, with four voices.']] },
};

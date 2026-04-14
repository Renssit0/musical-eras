import Database from 'better-sqlite3';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const db = new Database(join(__dirname, 'db.sqlite'));

db.exec(`
  CREATE TABLE IF NOT EXISTS composers (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name VARCHAR(255) NOT NULL,
    birth_year INT,
    death_year INT,
    era VARCHAR(100),
    photo VARCHAR(255),
    biography TEXT
  );

  CREATE TABLE IF NOT EXISTS pieces (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    composer_id INT NOT NULL,
    title VARCHAR(255) NOT NULL,
    year_composed INT,
    description TEXT,
    FOREIGN KEY (composer_id) REFERENCES composers(id)
  );
`);

// Seed data if empty
const count = db.prepare('SELECT COUNT(*) as c FROM composers').get();
if (count.c === 0) {
  const insertComposer = db.prepare(`
    INSERT INTO composers (name, birth_year, death_year, era, photo, biography)
    VALUES (?, ?, ?, ?, ?, ?)
  `);
  const insertPiece = db.prepare(`
    INSERT INTO pieces (composer_id, title, year_composed, description)
    VALUES (?, ?, ?, ?)
  `);

  const seed = db.transaction(() => {
    // Medieval
    const hildegard = insertComposer.run(
      'Hildegard von Bingen', 1098, 1179, 'Medieval',
      'images/placeholder.png',
      'Hildegard von Bingen was a German Benedictine abbess, writer, composer, philosopher, and polymath. She is considered one of the greatest composers of sacred monophony and the founder of scientific natural history in Germany. Her compositions, collected in the Symphonia armonie celestium revelationum, are among the largest surviving repertoires of any medieval composer.'
    );
    insertPiece.run(hildegard.lastInsertRowid, 'O Virtus Sapientiae', 1150, 'A soaring antiphon in praise of divine wisdom.');
    insertPiece.run(hildegard.lastInsertRowid, 'Ordo Virtutum', 1151, 'A morality play and the earliest known musical drama with an identified composer.');

    const machaut = insertComposer.run(
      'Guillaume de Machaut', 1300, 1377, 'Medieval',
      'images/placeholder.png',
      'Guillaume de Machaut was a medieval French poet and composer. He is one of the earliest composers on whom significant biographical information is available, and is widely considered the most important composer and poet of the 14th century. His Messe de Nostre Dame is the earliest known complete polyphonic setting of the Mass Ordinary by a single composer.'
    );
    insertPiece.run(machaut.lastInsertRowid, 'Messe de Nostre Dame', 1365, 'The earliest known complete polyphonic setting of the Ordinary of the Mass by a single composer.');
    insertPiece.run(machaut.lastInsertRowid, 'Ma fin est mon commencement', 1350, 'A rondeau whose music is a perfect palindrome, reflecting its text.');

    // Renaissance
    const palestrina = insertComposer.run(
      'Giovanni Pierluigi da Palestrina', 1525, 1594, 'Renaissance',
      'images/placeholder.png',
      'Giovanni Pierluigi da Palestrina was an Italian Renaissance composer of sacred music and the most prominent representative of the 16th-century Roman School of musical composition. His work has been considered the culmination of Renaissance polyphony and has had a lasting influence on the development of church music and counterpoint.'
    );
    insertPiece.run(palestrina.lastInsertRowid, 'Missa Papae Marcelli', 1567, 'A celebrated mass that reportedly convinced the Council of Trent to preserve polyphony in church music.');
    insertPiece.run(palestrina.lastInsertRowid, 'Sicut cervus', 1604, 'A serene motet for four voices, one of his most beloved choral works.');

    const monteverdi = insertComposer.run(
      'Claudio Monteverdi', 1567, 1643, 'Renaissance',
      'images/placeholder.png',
      "Claudio Monteverdi was an Italian composer, string player, choirmaster, and priest. A composer of both secular and sacred music, and a pioneer in the development of opera, he is considered a crucial transitional figure between the Renaissance and Baroque periods of music history. His opera L'Orfeo is widely regarded as the first great opera."
    );
    insertPiece.run(monteverdi.lastInsertRowid, "L'Orfeo", 1607, 'Widely regarded as the first great opera, blending Renaissance madrigal style with early Baroque drama.');
    insertPiece.run(monteverdi.lastInsertRowid, 'Vespro della Beata Vergine', 1610, 'A monumental collection of sacred music showcasing his mastery of both old and new styles.');

    // Baroque
    const bach = insertComposer.run(
      'Johann Sebastian Bach', 1685, 1750, 'Baroque',
      'images/placeholder.png',
      'Johann Sebastian Bach was a German composer and musician of the late Baroque period. He is known for his prolific output across virtually all musical forms of his time, including orchestral music, keyboard music, chamber music, and choral music. His works are revered for their technical command, artistic beauty, and intellectual depth, and he is widely considered one of the greatest composers in the history of Western music.'
    );
    insertPiece.run(bach.lastInsertRowid, 'The Well-Tempered Clavier', 1722, 'Two sets of preludes and fugues in all 24 major and minor keys, a cornerstone of keyboard repertoire.');
    insertPiece.run(bach.lastInsertRowid, 'Brandenburg Concertos', 1721, 'Six concertos dedicated to the Margrave of Brandenburg, showcasing the full range of Baroque orchestral color.');
    insertPiece.run(bach.lastInsertRowid, 'Mass in B minor', 1749, 'A monumental sacred work, considered one of the greatest choral compositions ever written.');

    const handel = insertComposer.run(
      'George Frideric Handel', 1685, 1759, 'Baroque',
      'images/placeholder.png',
      'George Frideric Handel was a German-British Baroque composer who spent the bulk of his career in London, becoming well known for his operas, oratorios, anthems, concerti grossi, and organ concertos. His Messiah oratorio is among the most frequently performed choral works in Western music. He is regarded as one of the greatest composers of the Baroque era.'
    );
    insertPiece.run(handel.lastInsertRowid, 'Messiah', 1741, 'An oratorio whose "Hallelujah" chorus is one of the most recognized pieces in all of classical music.');
    insertPiece.run(handel.lastInsertRowid, 'Water Music', 1717, 'A suite of orchestral movements composed for a royal barge procession on the River Thames.');

    const vivaldi = insertComposer.run(
      'Antonio Vivaldi', 1678, 1741, 'Baroque',
      'images/placeholder.png',
      'Antonio Vivaldi was an Italian Baroque composer, virtuoso violinist, teacher, and Roman Catholic priest. Born in Venice, he is recognized as one of the greatest Baroque composers and his influence during his lifetime was widespread across Europe. He composed many instrumental concertos, for the violin and a variety of other instruments, as well as sacred choral works and more than fifty operas.'
    );
    insertPiece.run(vivaldi.lastInsertRowid, 'The Four Seasons', 1725, 'Four violin concertos depicting the seasons, among the most popular and recognizable pieces of Baroque music.');
    insertPiece.run(vivaldi.lastInsertRowid, 'Gloria in D major', 1715, 'A joyful sacred choral work, one of his most frequently performed compositions today.');

    // Classical
    const mozart = insertComposer.run(
      'Wolfgang Amadeus Mozart', 1756, 1791, 'Classical',
      'images/placeholder.png',
      'Wolfgang Amadeus Mozart was a prolific and influential composer of the Classical period. Despite his short life, he composed more than 800 works, many acknowledged as pinnacles of symphonic, concertante, chamber, operatic, and choral music. He showed prodigious ability from his earliest childhood and is among the greatest composers in the history of Western music.'
    );
    insertPiece.run(mozart.lastInsertRowid, 'Symphony No. 40 in G minor', 1788, 'One of his most famous symphonies, notable for its dramatic opening theme and emotional intensity.');
    insertPiece.run(mozart.lastInsertRowid, 'Requiem in D minor', 1791, 'His final, unfinished work, left incomplete at his death and shrouded in mystery and legend.');
    insertPiece.run(mozart.lastInsertRowid, 'The Magic Flute', 1791, 'A beloved opera combining fairy tale, Masonic symbolism, and sublime music.');

    const haydn = insertComposer.run(
      'Joseph Haydn', 1732, 1809, 'Classical',
      'images/placeholder.png',
      'Joseph Haydn was an Austrian composer of the Classical period. He was instrumental in the development of chamber music such as the piano trio and his contributions to musical form have earned him the epithets "Father of the Symphony" and "Father of the String Quartet". Haydn spent much of his career as a court musician for the wealthy Esterházy family at their remote estate.'
    );
    insertPiece.run(haydn.lastInsertRowid, 'Symphony No. 94 "Surprise"', 1791, 'Named for the sudden loud chord in the slow movement, designed to wake up drowsy audience members.');
    insertPiece.run(haydn.lastInsertRowid, 'The Creation', 1798, 'An oratorio depicting the creation of the world, considered one of his greatest achievements.');

    const beethoven = insertComposer.run(
      'Ludwig van Beethoven', 1770, 1827, 'Classical',
      'images/placeholder.png',
      'Ludwig van Beethoven was a German composer and pianist. He is one of the most revered figures in the history of Western music; his works rank among the most performed of the classical music repertoire and span the transition from the Classical period to the Romantic era. His personal life was marked by a struggle against deafness, and some of his most important works were composed during the last ten years of his life, when he was almost totally deaf.'
    );
    insertPiece.run(beethoven.lastInsertRowid, 'Symphony No. 9 in D minor', 1824, 'His final symphony, featuring the choral finale "Ode to Joy", composed while completely deaf.');
    insertPiece.run(beethoven.lastInsertRowid, 'Moonlight Sonata', 1801, 'One of his most beloved piano sonatas, famous for its haunting first movement.');
    insertPiece.run(beethoven.lastInsertRowid, 'Symphony No. 5 in C minor', 1808, 'Opens with one of the most famous motifs in all of music — four notes that changed the world.');

    // Romantic
    const chopin = insertComposer.run(
      'Frédéric Chopin', 1810, 1849, 'Romantic',
      'images/placeholder.png',
      'Frédéric Chopin was a Polish composer and virtuoso pianist of the Romantic period who wrote primarily for solo piano. He has maintained worldwide renown as a leading musician of his era, one whose "poetic genius was based on a professional technique that was without equal in his generation." He was born in the Duchy of Warsaw and grew up in Warsaw, which in 1815 became part of Congress Poland.'
    );
    insertPiece.run(chopin.lastInsertRowid, 'Ballade No. 1 in G minor', 1835, 'A dramatic and passionate work, one of the most celebrated pieces in the piano repertoire.');
    insertPiece.run(chopin.lastInsertRowid, 'Nocturne in E-flat major, Op. 9 No. 2', 1832, 'Perhaps his most famous nocturne, a lyrical and deeply expressive piece for solo piano.');

    const wagner = insertComposer.run(
      'Richard Wagner', 1813, 1883, 'Romantic',
      'images/placeholder.png',
      'Richard Wagner was a German composer, theatre director, polemicist, and conductor who is chiefly known for his operas. Unlike most opera composers, Wagner wrote both the libretto and the music for each of his stage works. His compositions, particularly those of his later period, are notable for their complex texture, rich harmonies and orchestration, and the elaborate use of leitmotifs — musical phrases associated with individual characters, places, ideas, or plot elements.'
    );
    insertPiece.run(wagner.lastInsertRowid, 'The Ring Cycle', 1876, 'A cycle of four epic operas based on Norse mythology, lasting approximately 15 hours in total.');
    insertPiece.run(wagner.lastInsertRowid, 'Tristan und Isolde', 1865, 'A landmark opera whose opening chord is considered the beginning of modern harmonic language.');

    const brahms = insertComposer.run(
      'Johannes Brahms', 1833, 1897, 'Romantic',
      'images/placeholder.png',
      'Johannes Brahms was a German composer, pianist, and conductor of the mid-Romantic period. Born in Hamburg into a Lutheran family, he spent much of his professional life in Vienna. His four symphonies, two piano concertos, a violin concerto, and a double concerto are central to the orchestral repertoire. He composed for symphony orchestra, chamber ensembles, piano, organ, voice, and chorus.'
    );
    insertPiece.run(brahms.lastInsertRowid, 'Symphony No. 4 in E minor', 1885, 'His final symphony, ending with a powerful passacaglia movement of extraordinary craft.');
    insertPiece.run(brahms.lastInsertRowid, 'Ein deutsches Requiem', 1868, 'A large-scale choral work setting texts from the Lutheran Bible, one of the great Romantic choral works.');

    // Modern
    const debussy = insertComposer.run(
      'Claude Debussy', 1862, 1918, 'Modern',
      'images/placeholder.png',
      'Claude Debussy was a French composer. He is sometimes seen as the first Impressionist composer, although he vigorously rejected the term. He was among the most influential composers of the late 19th and early 20th centuries, and his use of non-traditional scales and chromaticism influenced many composers who followed. His piano works, orchestral pieces, and songs are central to the modern repertoire.'
    );
    insertPiece.run(debussy.lastInsertRowid, 'Clair de lune', 1905, 'The third movement of his Suite bergamasque, one of the most recognizable piano pieces ever written.');
    insertPiece.run(debussy.lastInsertRowid, 'La Mer', 1905, 'Three symphonic sketches depicting the sea, a masterpiece of orchestral color and texture.');

    const stravinsky = insertComposer.run(
      'Igor Stravinsky', 1882, 1971, 'Modern',
      'images/placeholder.png',
      'Igor Stravinsky was a Russian composer, pianist, and conductor, widely considered one of the most important and influential composers of the 20th century. His compositional career was notable for its stylistic diversity. He first achieved international fame with three ballets commissioned by the impresario Sergei Diaghilev and performed by the Ballets Russes: The Firebird, Petrushka, and The Rite of Spring.'
    );
    insertPiece.run(stravinsky.lastInsertRowid, 'The Rite of Spring', 1913, 'Its premiere caused a riot in the audience; today it is recognized as a revolutionary masterpiece of rhythm and dissonance.');
    insertPiece.run(stravinsky.lastInsertRowid, 'The Firebird', 1910, 'A ballet score that launched his international career, blending Russian folk music with dazzling orchestration.');
  });

  seed();
}

export default db;

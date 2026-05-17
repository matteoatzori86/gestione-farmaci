const sqlite3 =
  require('sqlite3').verbose();

const db =
  new sqlite3.Database(
    './farmaci.db',
    (err) => {

      if (err) {

        console.error(
          'Errore apertura database:',
          err.message
        );

      } else {

        console.log(
          'Database SQLite connesso'
        );
      }
    }
  );

db.serialize(() => {

  db.run(

    `
    CREATE TABLE IF NOT EXISTS farmaci (

      id INTEGER PRIMARY KEY AUTOINCREMENT,

      nome TEXT NOT NULL,

      principio_attivo TEXT NOT NULL,

      quantita INTEGER NOT NULL,

      unita TEXT NOT NULL,

      consumo_giornaliero INTEGER NOT NULL,

      scadenza TEXT NOT NULL
    )
    `,

    (err) => {

      if (err) {

        console.error(
          'Errore creazione tabella:',
          err.message
        );

      } else {

        console.log(
          'Tabella farmaci pronta'
        );
      }
    }
  );
});

module.exports = db;
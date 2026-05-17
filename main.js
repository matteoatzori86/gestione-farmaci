const {

  app,

  BrowserWindow,

  ipcMain

} = require('electron');

const path =
  require('path');

const db =
  require('./database');

// CREAZIONE FINESTRA
function createWindow() {

  const win =
    new BrowserWindow({

      width: 1200,

      height: 800,

      webPreferences: {

        preload: path.join(
          __dirname,
          'preload.js'
        ),

        contextIsolation: true,

        nodeIntegration: false
      }
    });

  win.loadFile(
    'index.html'
  );
}

// AVVIO APP
app.whenReady().then(() => {

  createWindow();

  app.on(

    'activate',

    () => {

      if (
        BrowserWindow
          .getAllWindows()
          .length === 0
      ) {

        createWindow();
      }
    }
  );
});

// CHIUSURA APP
app.on(

  'window-all-closed',

  () => {

    if (
      process.platform !==
      'darwin'
    ) {

      app.quit();
    }
  }
);

// ======================
// AGGIUNGI FARMACO
// ======================

ipcMain.handle(

  'aggiungi-farmaco',

  async (
    event,
    farmaco
  ) => {

    return new Promise(

      (
        resolve,
        reject
      ) => {

        db.run(

          `
          INSERT INTO farmaci
          (
            nome,
            principio_attivo,
            quantita,
            unita,
            consumo_giornaliero,
            scadenza
          )

          VALUES (?, ?, ?, ?, ?, ?)
          `,

          [

            farmaco.nome,

            farmaco.principio_attivo,

            farmaco.quantita,

            farmaco.unita,

            farmaco.consumo_giornaliero,

            farmaco.scadenza
          ],

          function(err) {

            if (err) {

              console.error(
                err
              );

              reject(err);

            } else {

              resolve({

                id:
                  this.lastID
              });
            }
          }
        );
      }
    );
  }
);

// ======================
// LISTA FARMACI
// ======================

ipcMain.handle(

  'lista-farmaci',

  async () => {

    return new Promise(

      (
        resolve,
        reject
      ) => {

        db.all(

          `
          SELECT *

          FROM farmaci

          ORDER BY nome
          COLLATE NOCASE ASC
          `,

          [],

          (
            err,
            rows
          ) => {

            if (err) {

              console.error(
                err
              );

              reject(err);

            } else {

              resolve(rows);
            }
          }
        );
      }
    );
  }
);

// ======================
// ELIMINA FARMACO
// ======================

ipcMain.handle(

  'elimina-farmaco',

  async (
    event,
    id
  ) => {

    return new Promise(

      (
        resolve,
        reject
      ) => {

        db.run(

          `
          DELETE FROM farmaci

          WHERE id = ?
          `,

          [id],

          function(err) {

            if (err) {

              console.error(
                err
              );

              reject(err);

            } else {

              resolve({

                eliminati:
                  this.changes
              });
            }
          }
        );
      }
    );
  }
);

// ======================
// MODIFICA QUANTITÀ
// ======================

ipcMain.handle(

  'modifica-quantita',

  async (
    event,
    id,
    quantita
  ) => {

    return new Promise(

      (
        resolve,
        reject
      ) => {

        db.run(

          `
          UPDATE farmaci

          SET quantita = ?

          WHERE id = ?
          `,

          [
            quantita,
            id
          ],

          function(err) {

            if (err) {

              console.error(
                err
              );

              reject(err);

            } else {

              resolve({

                modificati:
                  this.changes
              });
            }
          }
        );
      }
    );
  }
);
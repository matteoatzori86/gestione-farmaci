// ======================
// ELEMENTI HTML
// ======================

const salvaBtn =
  document.getElementById(
    'salva'
  );

const listaFarmaci =
  document.getElementById(
    'listaFarmaci'
  );

const modal =
  document.getElementById(
    'modalDettaglio'
  );

const chiudiModal =
  document.getElementById(
    'chiudiModal'
  );

// ======================
// CARICA FARMACI
// ======================

async function caricaFarmaci() {

  try {

    const farmaci =
      await window.api
        .listaFarmaci();

    listaFarmaci.innerHTML =
      '';

farmaci.forEach(f => {

  const row =
    document.createElement(
      'tr'
    );

  // DURATA
  const durata =

    f.consumo_giornaliero > 0

      ? Math.floor(

          f.quantita /
          f.consumo_giornaliero
        )

      : 0;

  // DATA ITALIANA
  const dataItaliana =

    new Date(
      f.scadenza
    ).toLocaleDateString(
      'it-IT'
    );

  // CONTROLLO SCADENZA
  const oggi =
    new Date();

  const scadenza =
    new Date(
      f.scadenza
    );

  const differenzaGiorni =

    Math.ceil(

      (
        scadenza - oggi
      ) /

      (
        1000 * 60 * 60 * 24
      )
    );

  // COLORI RIGA
  if (differenzaGiorni < 0) {

    row.classList.add(
      'farmaco-scaduto'
    );

  } else if (
    differenzaGiorni <= 30
  ) {

    row.classList.add(
      'farmaco-scadenza'
    );
  }

  row.innerHTML = `

        <td>

          <button
            class="farmaco-btn"
            data-id="${f.id}"
          >

            ${f.nome}

          </button>

        </td>

        <td>

          <input
            type="number"
            value="${f.quantita}"
            min="0"
            class="quantita-input"
            data-id="${f.id}"
          >

          <br>

          <small>

            ${f.unita || ''}

          </small>

        </td>

        <td>

          ${durata} giorni

        </td>

        <td>

          ${dataItaliana}

        </td>

        <td>

          <button
            class="salva-quantita"
            data-id="${f.id}"
          >

            Salva

          </button>

          <button
            class="elimina-btn"
            data-id="${f.id}"
          >

            Elimina

          </button>

        </td>
      `;

      listaFarmaci.appendChild(
        row
      );

      // ======================
      // CLICK DETTAGLIO
      // ======================

      const farmacoBtn =
        row.querySelector(
          '.farmaco-btn'
        );

      farmacoBtn
        .addEventListener(

          'click',

          () => {

            try {

              document
                .getElementById(
                  'dettaglioNome'
                ).innerText =

                f.nome;

              document
                .getElementById(
                  'dettaglioPrincipio'
                ).innerText =

                f.principio_attivo || '';

              document
                .getElementById(
                  'dettaglioQuantita'
                ).innerText =

                f.quantita;

              document
                .getElementById(
                  'dettaglioUnita'
                ).innerText =

                f.unita || '';

              document
                .getElementById(
                  'dettaglioDurata'
                ).innerText =

                `${durata} giorni`;

              document
                .getElementById(
                  'dettaglioScadenza'
                ).innerText =

                dataItaliana;

              modal.style.display =
                'block';

            } catch(err) {

              console.error(err);
            }
          }
        );

      // ======================
      // ELIMINA FARMACO
      // ======================

      const eliminaBtn =
        row.querySelector(
          '.elimina-btn'
        );

      eliminaBtn
        .addEventListener(

          'click',

          async () => {

            try {

              await window.api
                .eliminaFarmaco(
                  f.id
                );

              caricaFarmaci();

            } catch(err) {

              console.error(err);

              alert(
                'Errore eliminazione'
              );
            }
          }
        );

      // ======================
      // MODIFICA QUANTITÀ
      // ======================

      const salvaQuantitaBtn =
        row.querySelector(
          '.salva-quantita'
        );

      salvaQuantitaBtn
        .addEventListener(

          'click',

          async () => {

            try {

              const id =
                salvaQuantitaBtn
                  .dataset.id;

              const input =
                row.querySelector(
                  '.quantita-input'
                );

              const nuovaQuantita =
                parseInt(
                  input.value
                ) || 0;

              await window.api
                .modificaQuantita(

                  id,

                  nuovaQuantita
                );

              caricaFarmaci();

            } catch(err) {

              console.error(err);

              alert(
                'Errore modifica quantità'
              );
            }
          }
        );
    });

  } catch(err) {

    console.error(err);

    alert(
      'Errore caricamento farmaci'
    );
  }
}

// ======================
// AGGIUNGI FARMACO
// ======================

salvaBtn.addEventListener(

  'click',

  async () => {

    try {

      const nome =
        document.getElementById(
          'nome'
        ).value.trim();

      const principio_attivo =
        document.getElementById(
          'principioAttivo'
        ).value.trim();

      const quantita =
        parseInt(

          document.getElementById(
            'quantita'
          ).value

        ) || 0;

      const unita =
        document.getElementById(
          'unita'
        ).value;

      const consumo_giornaliero =
        parseInt(

          document.getElementById(
            'consumoGiornaliero'
          ).value

        ) || 1;

      const scadenza =
        document.getElementById(
          'scadenza'
        ).value;

      // VALIDAZIONE

      if (

        nome === '' ||

        principio_attivo === '' ||

        quantita <= 0 ||

        consumo_giornaliero <= 0 ||

        scadenza === ''

      ) {

        alert(
          'Compila tutti i campi'
        );

        return;
      }

      // SALVATAGGIO

      await window.api
        .aggiungiFarmaco({

          nome,

          principio_attivo,

          quantita,

          unita,

          consumo_giornaliero,

          scadenza
        });

      // RESET CAMPI

      document.getElementById(
        'nome'
      ).value = '';

      document.getElementById(
        'principioAttivo'
      ).value = '';

      document.getElementById(
        'quantita'
      ).value = '';

      document.getElementById(
        'consumoGiornaliero'
      ).value = '';

      document.getElementById(
        'scadenza'
      ).value = '';

      document.getElementById(
        'unita'
      ).value = 'cp';

      // RICARICA LISTA

      caricaFarmaci();

    } catch(err) {

      console.error(err);

      alert(
        'Errore aggiunta farmaco'
      );
    }
  }
);

// ======================
// CHIUSURA MODALE
// ======================

chiudiModal.addEventListener(

  'click',

  () => {

    modal.style.display =
      'none';
  }
);

window.addEventListener(

  'click',

  (event) => {

    if (
      event.target === modal
    ) {

      modal.style.display =
        'none';
    }
  }
);

// ======================
// AVVIO APP
// ======================

caricaFarmaci();
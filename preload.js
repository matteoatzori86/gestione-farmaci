const {

  contextBridge,

  ipcRenderer

} = require('electron');

contextBridge.exposeInMainWorld(

  'api',

  {

    // ======================
    // AGGIUNGI FARMACO
    // ======================

    aggiungiFarmaco: (
      farmaco
    ) =>

      ipcRenderer.invoke(

        'aggiungi-farmaco',

        farmaco
      ),

    // ======================
    // LISTA FARMACI
    // ======================

    listaFarmaci: () =>

      ipcRenderer.invoke(

        'lista-farmaci'
      ),

    // ======================
    // ELIMINA FARMACO
    // ======================

    eliminaFarmaco: (
      id
    ) =>

      ipcRenderer.invoke(

        'elimina-farmaco',

        id
      ),

    // ======================
    // MODIFICA QUANTITÀ
    // ======================

    modificaQuantita: (

      id,

      quantita

    ) =>

      ipcRenderer.invoke(

        'modifica-quantita',

        id,

        quantita
      )
  }
);
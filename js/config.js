const APP_CONFIG = {
  empresaId: "laguarida",
  empresaNombre: "La Guarida",
  colorPrimario: "#30351f",
  colorSecundario: "#6d4c2b",
  // URL del Web App de Google Apps Script (ver DUPLICAR.md). Vacío = sin sincronización.
  sheetsWebAppUrl: "https://script.google.com/macros/s/AKfycbwW-MYAf065fAYBqIX-YPn-jhSo7qyj9Fkgg13Fr8SEUVu6H44pNfP86s0an-hrzwyM/exec",
  // Mismo token que SHARED_SECRET en google-apps-script/Code.gs.
  sheetsSyncToken: "LG2026",
  // Productos por orden/aplicación (por defecto 6). Ver producto7... en Code.gs.
  maxProductos: 7,
};

export { APP_CONFIG };

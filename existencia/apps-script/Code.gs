// Google Apps Script: recibe los reportes y los agrega a las hojas "Ventas" y "Existencia".
var COLS = {
  VENTA: ["fecha","promotora","cod_pdv","pdv","zona","categoria","cod_producto","producto","unidades_vendidas","comentarios"],
  EXISTENCIA: ["fecha","promotora","cod_pdv","pdv","zona","categoria","cod_producto","producto","existencia","cantidad","comentarios"]
};
function doPost(e) {
  var rows = JSON.parse(e.postData.contents);
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  rows.forEach(function (r) {
    var tipo = r.tipo === "VENTA" ? "VENTA" : "EXISTENCIA";
    var name = tipo === "VENTA" ? "Ventas" : "Existencia";
    var sh = ss.getSheetByName(name) || ss.insertSheet(name);
    if (sh.getLastRow() === 0) sh.appendRow(COLS[tipo]);
    sh.appendRow(COLS[tipo].map(function (c) { return r[c]; }));
  });
  return ContentService.createTextOutput("ok");
}

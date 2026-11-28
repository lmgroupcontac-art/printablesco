// Google Apps Script: recibe el relevamiento y lo agrega a la hoja "Existencia".
function doPost(e) {
  var rows = JSON.parse(e.postData.contents);
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sh = ss.getSheetByName("Existencia") || ss.insertSheet("Existencia");
  var cols = ["fecha","promotora","cod_pdv","pdv","zona","categoria","cod_producto","producto","existencia","cantidad","comentarios"];
  if (sh.getLastRow() === 0) sh.appendRow(cols);
  rows.forEach(function (r) { sh.appendRow(cols.map(function (c) { return r[c]; })); });
  return ContentService.createTextOutput("ok");
}

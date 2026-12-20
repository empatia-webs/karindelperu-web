/**
 * Karin del Perú · guarda las dedicatorias de la web en Google Sheets.
 * Pegar en la hoja "Karin del Perú · Dedicatorias y contactos"
 * (Extensiones > Apps Script) y publicar como aplicación web:
 *   Ejecutar como: Yo · Quién tiene acceso: Cualquier persona.
 */
var HOJA_ID = '1ouwzhI2TiaazSx1sFzUD0XTk_3s04omX8OD0l8IaF8U';

function limpio(v, max) {
  v = String(v == null ? '' : v).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '').trim().slice(0, max);
  // Evita que un texto se lea como fórmula en la hoja
  if (/^[=+\-@]/.test(v)) v = "'" + v;
  return v;
}

function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    var d = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    var nombre = limpio(d.nombre, 80), mensaje = limpio(d.mensaje, 1000);
    if (!nombre || !mensaje) return respuesta({ ok: false });
    lock.waitLock(10000);
    var hoja = SpreadsheetApp.openById(HOJA_ID).getSheets()[0];
    // Crea los títulos de las dos columnas nuevas la primera vez
    if (!hoja.getRange('K1').getValue()) {
      hoja.getRange('K1:L1').setValues([['Fecha del evento', 'Tipo de evento']]);
    }
    hoja.appendRow([
      new Date(), nombre, limpio(d.motivo, 30), mensaje, limpio(d.ciudad, 80),
      limpio(d.email, 120), limpio(d.whatsapp, 30), limpio(d.acepta, 3),
      limpio(d.idioma, 2), limpio(d.origen, 60),
      limpio(d.fechaEvento, 20), limpio(d.tipoEvento, 60)
    ]);
    return respuesta({ ok: true });
  } catch (err) {
    return respuesta({ ok: false });
  } finally {
    try { lock.releaseLock(); } catch (x) {}
  }
}

function doGet() { return respuesta({ ok: true, servicio: 'dedicatorias' }); }

function respuesta(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}

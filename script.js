// Configuración del evento
const TARGET_UTC_ISO = '2025-08-31T18:00:00Z'; // 13:00 Lima == 18:00 UTC
const LIMA_TZ = 'America/Lima';
const EVENT_COUNTRY = 'Perú';

const $ = (sel) => document.querySelector(sel);
const pad2 = (n) => String(n).padStart(2,'0');
const formatInTZ = (date, tz, opts) =>
  new Intl.DateTimeFormat('es-PE', { timeZone: tz, ...opts }).format(date);

const targetUTC = new Date(TARGET_UTC_ISO);

// Metadatos
$('#tz').textContent = LIMA_TZ;
$('#location').textContent = EVENT_COUNTRY;
$('#event-datetime').textContent = formatInTZ(targetUTC, LIMA_TZ, { dateStyle: 'full', timeStyle: 'short' });
$('#your-tz').textContent = Intl.DateTimeFormat().resolvedOptions().timeZone || 'Desconocida';

// Hora de Lima en vivo
function tickNowLima(){
  $('#now-lima').textContent = formatInTZ(new Date(), LIMA_TZ, { dateStyle: 'full', timeStyle: 'medium' });
}
tickNowLima();
setInterval(tickNowLima, 1000);

// Cuenta regresiva
const startEpoch = Date.now();
const windowMs = 48 * 3600 * 1000;

function updateCountdown(){
  const now = Date.now();
  let diff = targetUTC.getTime() - now;

  if (diff <= 0){
    $('#d').textContent = 0;
    $('#h').textContent = '00';
    $('#m').textContent = '00';
    $('#s').textContent = '00';
    $('#bar').style.width = '100%';
    document.title = 'Evento finalizado';
    return;
  }

  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  $('#d').textContent = days;
  $('#h').textContent = pad2(hours);
  $('#m').textContent = pad2(minutes);
  $('#s').textContent = pad2(seconds);

  // Barra de progreso
  const msToEvent = targetUTC.getTime() - startEpoch;
  const progressed = Math.min(1, Math.max(0, 1 - (diff / Math.max(windowMs, msToEvent))));
  $('#bar').style.width = (progressed * 100).toFixed(2) + '%';

  // Cambiar título dinámico
  document.title = `⏳ ${days}d ${pad2(hours)}:${pad2(minutes)}:${pad2(seconds)} — 31/08/2025 1:00 p. m.`;
}

updateCountdown();
setInterval(updateCountdown, 1000);

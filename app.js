'use strict';

const form = document.querySelector('#editor');
const lang = document.querySelector('#lang');
const output = document.querySelector('#output');
const fallback = document.querySelector('#fallback');
const feedback = document.querySelector('#feedback');
const readiness = document.querySelector('#readiness');
const copy = document.querySelector('#copy');
const download = document.querySelector('#download');
const review = document.querySelector('#review');
const names = ['título', 'pasos', 'resultado esperado', 'resultado observado', 'entorno', 'evidencia'];
const displayNames = keys => keys.map(key => names[repro.fields.indexOf(key)]).join(', ');

function render() {
  const { safe, missing, redacted } = repro.prepare(Object.fromEntries(new FormData(form)));
  const ready = missing.length === 0;
  output.value = ready ? repro.report(safe, lang.value) : '';
  readiness.textContent = (ready ? 'Campos completos. Revisa el borrador.' : 'Completa ' + displayNames(missing) + '.') +
    (redacted.length ? ' Se ocultaron posibles credenciales en: ' + displayNames(redacted) + '.' : '');
  for (const button of [copy, download, review]) button.disabled = !ready;
  fallback.hidden = true;
  fallback.value = '';
  feedback.textContent = '';
}

async function copyText(text, message) {
  try {
    await navigator.clipboard.writeText(text);
    feedback.textContent = message;
  } catch {
    fallback.value = text;
    fallback.hidden = false;
    fallback.focus();
    fallback.select();
    feedback.textContent = 'El texto quedó seleccionado para copiarlo con el menú del ratón.';
  }
}

document.querySelector('#example').addEventListener('click', () => {
  if ([...new FormData(form).values()].some(value => value.trim()) && !window.confirm('¿Reemplazar el borrador con el ejemplo?')) return;
  const sample = {
    title: 'El filtro se pierde al volver a la lista',
    steps: 'Abre la lista de tareas.\nFiltra por «Pendientes».\nAbre una tarea y vuelve a la lista.',
    expected: 'La lista conserva el filtro «Pendientes».',
    actual: 'La lista vuelve a mostrar todas las tareas.',
    environment: 'Aplicación ficticia v1.2.0 · Windows 11 · Firefox',
    evidence: ''
  };
  for (const [name, value] of Object.entries(sample)) form.elements.namedItem(name).value = value;
  render();
});
form.addEventListener('submit', event => event.preventDefault());
form.addEventListener('input', render);
lang.addEventListener('change', render);
copy.addEventListener('click', () => copyText(output.value, 'Markdown copiado.'));
review.addEventListener('click', () => copyText(repro.review(output.value, lang.value),
  'Prompt copiado. Revísalo antes de pegarlo en el servicio de IA que elijas.'));
download.addEventListener('click', () => {
  const url = URL.createObjectURL(new Blob([output.value], { type: 'text/markdown;charset=utf-8' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = 'reporte-de-fallo.md';
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  feedback.textContent = 'Descarga iniciada.';
});
render();

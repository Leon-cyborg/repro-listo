#!/usr/bin/env node
'use strict';

const { readFileSync } = require('node:fs');
const { parseArgs } = require('node:util');
const { prepare, report, review } = require('./core.js');

try {
  const { values, positionals } = parseArgs({
    options: { lang: { type: 'string', default: 'es' }, review: { type: 'boolean' }, help: { type: 'boolean', short: 'h' } },
    allowPositionals: true
  });
  if (values.help) {
    console.log('Uso: repro-listo [--lang es|en] [--review] <archivo.json>');
    console.log('Escribe el borrador en stdout. --review genera un prompt opcional para revisar con IA.');
  } else {
    if (positionals.length !== 1 || !['es', 'en'].includes(values.lang)) {
      throw new Error('Indica un archivo JSON y usa --lang es o --lang en. Consulta --help.');
    }
    const input = JSON.parse(readFileSync(positionals[0], 'utf8').replace(/^\uFEFF/, ''));
    const { safe, missing, redacted } = prepare(input);
    if (missing.length) throw new Error('Campos requeridos: ' + missing.join(', '));
    if (redacted.length) console.error('Se ocultaron posibles credenciales en: ' + redacted.join(', '));
    const markdown = report(safe, values.lang);
    process.stdout.write(values.review ? review(markdown, values.lang) + '\n' : markdown);
  }
} catch (error) {
  console.error(error instanceof SyntaxError ? 'No se pudo interpretar el JSON.' : error.message);
  process.exitCode = 1;
}

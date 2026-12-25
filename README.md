# Repro Listo

Convierte notas de un fallo de software en un reporte que una persona de mantenimiento pueda reproducir. Funciona desde el navegador o desde la terminal, sin cuenta ni dependencias.

1. Abre [la demo](https://leon-cyborg.github.io/repro-listo/) o el archivo `index.html` y pulsa **Cargar ejemplo ficticio**.
2. Completa los pasos, lo que esperabas, lo que ocurrió y el entorno.
3. Descarga el archivo Markdown o cópialo en el formulario del proyecto. Respeta la plantilla del repositorio si tiene una.

El selector de idioma cambia los encabezados del reporte. El texto que escribió la persona se conserva.

## Terminal

Con Node.js 20 o posterior, ejecuta:

```sh
node cli.cjs ejemplo.json
node cli.cjs --lang en ejemplo.json
node cli.cjs --review ejemplo.json
```

Cuando la versión esté disponible en el registro público, usa `npm install -g repro-listo` y luego `repro-listo ejemplo.json`. Para instalar desde una copia local, ejecuta `npm pack` y después `npm install -g ./repro-listo-0.1.0.tgz`.

## Revisión con IA

La opción **Copiar prompt para IA** o la bandera `--review` prepara un prompt que pide detalles faltantes y sugiere un título sin inventar hechos. La revisión se ejecuta si decides pegar el prompt en tu servicio de IA. La herramienta procesa el borrador localmente, señala cuando ocultó patrones comunes de credenciales y nunca envía el reporte por su cuenta. Revisa el texto por si contiene información sensible fuera de esos patrones.

## Motivación y contribuciones

Los reportes incompletos obligan a pedir más información antes de investigar un fallo. La evidencia detrás del diseño incluye un [estudio de reportes de 250 proyectos de GitHub](https://link.springer.com/article/10.1007/s10664-020-09882-Z) y las [recomendaciones de GitHub para formularios de incidencias](https://docs.github.com/en/communities/using-templates-to-encourage-useful-issues-and-pull-requests/syntax-for-issue-forms).

Para evaluar la utilidad, compara reportes reales anonimizados antes y después: ¿puede otra persona repetir los pasos y entender lo que debía ocurrir sin pedir aclaraciones? Las mejoras pueden incluir instrucciones más claras, pruebas con lectores de pantalla o casos ficticios en otros idiomas.

[Licencia MIT](LICENSE)

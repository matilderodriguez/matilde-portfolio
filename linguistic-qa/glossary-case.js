'use strict';

(() => {
  const extract = 'https://www.energy.gov/sites/default/files/2026-04/DOE-HDBK-1018-93_VOL1.pdf';
  const proposed = new Map([
    ['centrifugal pump', ['Improve evidence', 1]],
    ['impeller', ['Retain', 1]],
    ['volute', ['Improve evidence', 1]],
    ['diffuser', ['Correct source reference', 3]],
    ['wearing ring', ['Retain', 8]],
    ['stuffing box', ['Retain', 9]],
    ['packing', ['Retain', 9]],
    ['gland', ['Retain', 9]],
    ['lantern ring', ['Retain', 9]],
    ['cavitation', ['Improve evidence', 16]],
    ['NPSHA', ['Revise notation', 12]],
    ['NPSHR', ['Revise notation', 12]],
    ['shutoff head', ['Retain', 14]],
    ['pump runout', ['Escalate terminology', 14]],
    ['gas binding', ['Retain', 15]]
  ]);
  const details = document.getElementById('original-glossary');
  const status = document.getElementById('glossary-original-status');
  const container = document.getElementById('glossary-entries');
  let load;

  function element(tag, text) {
    const node = document.createElement(tag);
    node.textContent = text;
    return node;
  }

  async function showOriginal() {
    status.textContent = 'Loading original glossary…';
    try {
      const response = await fetch(document.getElementById('glossary-download').href);
      if (!response.ok) throw new Error('Glossary unavailable');
      const original = await response.text();
      // The supplied Markdown contains two citations that span multiple lines.
      const entries = [...original.matchAll(/^\| ([^|\n]+) \| ([^|\n]+) \| ([^|\n]+) \| (p\. [^|]+) \|$/gm)];
      if (entries.length !== proposed.size || new Set(entries.map(row => row[1])).size !== proposed.size
        || entries.some(row => !proposed.has(row[1]))) throw new Error('Incomplete glossary');

      container.replaceChildren(...entries.map(([, term, translation, definition, citation]) => {
        const [decision, page] = proposed.get(term);
        const row = element('article', '');
        const heading = element('h3', term + ' → ');
        const spanish = element('span', translation);
        spanish.lang = 'es';
        heading.append(spanish);
        const source = element('a', 'Printed p. ' + page + ' · PDF p. ' + (94 + page) + ' ↗');
        source.href = extract + '#page=' + (94 + page);
        source.target = '_blank';
        source.rel = 'noopener noreferrer';
        source.setAttribute('aria-label', source.textContent + ' (opens in a new tab)');
        const assessment = element('p', 'Provisional review · ' + decision + ' · ');
        assessment.className = 'version-label';
        assessment.append(source);
        row.append(heading, element('p', definition), element('blockquote', citation), assessment);
        return row;
      }));
      status.textContent = '';
    } catch {
      status.textContent = 'The glossary could not be displayed. Try the download link or reopen this section.';
      load = undefined;
    }
  }

  function loadWhenOpen() {
    if (details.open && !load) load = showOriginal();
  }
  details.addEventListener('toggle', loadWhenOpen);
  loadWhenOpen();
})();

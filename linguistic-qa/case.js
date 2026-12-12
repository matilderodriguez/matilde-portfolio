'use strict';

(() => {
  // All three versions and the review evidence were authored for this fictional demonstration.
  const sections = [
    {
      id: 'case-scope', title: 'Overview', es: 'Descripción',
      paragraphs: [
        ['The [Aster L4] is a dimmable LED strip for indoor display cabinets and shelving. Its warm-white light highlights objects without adding a separate lamp to the display.',
         'La tira LED regulable [Aster L4] está diseñada para vitrinas y estantes de interior. Su luz blanca cálida resalta los objetos sin necesidad de añadir una lámpara a la vitrina.'],
        ['Product code: [AL4-03]. Select this code when ordering a replacement for the three-metre kit.',
         'Código de producto: [AL4-03]. Selecciona este código al pedir un repuesto para el kit de tres metros.']
      ],
      finding: {
        title: 'Protected identifiers', outcome: 'False positive dismissed',
        reason: 'A simulated untranslated-text warning highlights the model and product code. Both identifiers match the brief exactly, and the surrounding copy has been translated.',
        evidence: 'Translation brief §1 · Keep Aster L4 and AL4-03 verbatim in every locale. Translate the product description and specification labels.'
      }
    },
    {
      id: 'case-term', title: 'Lighting controls', es: 'Control de la iluminación',
      paragraphs: [
        ['Use the included remote control to adjust the brightness. Point it at the receiver and use the brightness buttons to find a suitable level.',
         'Usa el mando a distancia incluido para ajustar el brillo. Apúntalo hacia el receptor y utiliza los botones de brillo para elegir el nivel adecuado.',
         'Usa el control remoto incluido para ajustar el brillo. Apúntalo hacia el receptor y utiliza los botones de brillo para elegir el nivel adecuado.'],
        ['The strip provides a fixed warm-white colour. The brightness control changes the light level only.',
         'La tira emite luz blanca cálida de color fijo. El control de brillo solo modifica el nivel de iluminación.']
      ],
      finding: {
        title: 'Control terminology', outcome: 'Minor · Consistency corrected',
        reason: 'Both Spanish terms are valid. The brief specifies “control remoto” for this international listing, and the box contents already use that term. The revision gives the same component one name.',
        evidence: 'Approved glossary §2 · remote control → control remoto. Use this term throughout the listing and box contents.'
      }
    },
    {
      id: 'case-spec', title: 'Technical specifications', es: 'Especificaciones técnicas',
      paragraphs: [
        ['Length: 3 m. Width: 8 mm. Minimum operating temperature: −5 °C.',
         'Longitud: 3 cm. Ancho: 8 mm. Temperatura mínima de funcionamiento: 5 °C.',
         'Longitud: 3 m. Ancho: 8 mm. Temperatura mínima de funcionamiento: −5 °C.'],
        ['Supply: 24 V DC via the supplied adaptor. Light colour: warm white, 3,000 K.',
         'Alimentación: 24 V CC mediante el adaptador incluido. Color de la luz: blanco cálido, 3000 K.']
      ],
      finding: {
        title: 'Length and temperature', outcome: 'Major · Accuracy corrected',
        reason: 'The draft changes metres to centimetres and drops the minus sign. Both errors can affect purchase or installation decisions. The width is correct; 3000 K and 3,000 K represent the same value.',
        evidence: 'Supplier sheet rev. A §3 · Length 3 m, width 8 mm, minimum operating temperature −5 °C, supply 24 V DC, colour temperature 3,000 K.'
      }
    },
    {
      id: 'case-source', title: 'Power rating', es: 'Potencia nominal',
      paragraphs: [
        ['Rated power: 12.',
         'Potencia nominal: 12.',
         'Potencia nominal: [pendiente de confirmación del proveedor].'],
        ['Use the supplied adaptor. Check the connector orientation before plugging in the strip.',
         'Usa el adaptador incluido. Comprueba la orientación del conector antes de enchufar la tira.']
      ],
      finding: {
        title: 'Missing power unit', outcome: 'Open · Source issue escalated',
        reason: 'The draft faithfully repeats an incomplete source value. The revised file carries an editorial placeholder. The product owner must confirm the unit and whether the rating covers one metre or the full strip before publication.',
        evidence: 'Supplier sheet rev. A §4 · The rated power cell contains “12”. The sheet supplies neither a unit nor a measurement basis.'
      }
    },
    {
      id: 'installation', title: 'Installation', es: 'Instalación',
      paragraphs: [
        ['Before removing the adhesive backing, place the strip along the shelf and check that the cable reaches the intended power outlet. Choose a smooth, clean, dry mounting surface.',
         'Antes de retirar el protector del adhesivo, coloca la tira a lo largo del estante y comprueba que el cable llegue a la toma de corriente prevista. Elige una superficie de montaje lisa, limpia y seca.'],
        ['Disconnect the adaptor from the mains before fitting the strip. Remove the backing gradually and press the strip into place without twisting it. Reconnect the adaptor once the strip and receiver are in position.',
         'Desconecta el adaptador de la red eléctrica antes de instalar la tira. Retira el protector poco a poco y presiona la tira sobre la superficie sin torcerla. Vuelve a conectar el adaptador cuando la tira y el receptor estén en su sitio.']
      ]
    },
    {
      id: 'box-contents', title: 'Box contents', es: 'Contenido de la caja',
      paragraphs: [
        ['The kit includes one LED strip, a 24 V adaptor, a receiver, a remote control and a quick-start guide. Check the box contents before installing the strip.',
         'El kit incluye una tira LED, un adaptador de 24 V, un receptor, un control remoto y una guía de inicio rápido. Comprueba el contenido de la caja antes de instalar la tira.']
      ]
    },
    {
      id: 'care', title: 'Care and support', es: 'Cuidado y asistencia',
      paragraphs: [
        ['Disconnect the adaptor before cleaning. Wipe the strip with a dry, soft cloth and keep liquids away from the receiver and connectors.',
         'Desconecta el adaptador antes de limpiar la tira. Límpiala con un paño suave y seco y evita que los líquidos entren en contacto con el receptor y los conectores.'],
        ['If the strip does not respond, check that the receiver is connected and that the remote control has a working battery. For replacement parts, quote [AL4-03] when contacting support.',
         'Si la tira no responde, comprueba que el receptor esté conectado y que la pila del control remoto funcione. Para solicitar repuestos, indica el código [AL4-03] al contactar con el servicio de asistencia.']
      ]
    }
  ];
  const modes = {compare: 'Compare Spanish', en: 'English source', es: 'Spanish draft', rev: 'Revised Spanish'};
  const get = id => document.getElementById(id);
  const reader = get('case-reader');
  const controls = get('case-versions');

  function element(tag, text, className) {
    const node = document.createElement(tag);
    if (text) node.textContent = text;
    if (className) node.className = className;
    return node;
  }

  function link(label, id) {
    const anchor = element('a', label);
    anchor.href = '#' + id;
    return anchor;
  }

  function paragraph(text, lang) {
    const p = element('p');
    p.lang = lang;
    for (const part of text.split(/(\[(?:Aster L4|AL4-03)\])/)) {
      if (/^\[(?:Aster L4|AL4-03)\]$/.test(part)) p.append(element('mark', part.slice(1, -1)));
      else p.append(part);
    }
    return p;
  }

  function comparison(draft, revised) {
    const pair = element('div', '', 'revision-pair');
    const measurements = text => [...text.matchAll(/[−-]?\d+\s*(?:cm|mm|m|°C)(?![\p{L}\p{N}])/gu)];
    const values = [measurements(draft), measurements(revised)];
    for (const [index, [label, text]] of [[modes.es, draft], [modes.rev, revised]].entries()) {
      const part = element('div');
      const p = paragraph(text, 'es');
      // Highlight changed measurements separately from protected identifiers.
      if (values[0].length && values[0].length === values[1].length && !/\[(?:Aster L4|AL4-03)\]/.test(text)) {
        const changes = values[index].filter((match, i) => match[0] !== values[1-index][i][0]);
        if (changes.length) {
          let end = 0;
          p.replaceChildren();
          for (const match of changes) {
            p.append(text.slice(end, match.index), element('mark', match[0], index === 0 ? 'qa-changed-draft' : 'qa-changed-revised'));
            end = match.index + match[0].length;
          }
          p.append(text.slice(end));
        }
      }
      // These case-specific annotations distinguish terminology consistency
      // and an unresolved source query from numerical translation errors.
      const annotations = [
        {before: 'mando a distancia', after: 'control remoto', classes: ['qa-changed-draft', 'qa-changed-revised']},
        {before: 'Potencia nominal: 12.', after: 'Potencia nominal: [pendiente de confirmación del proveedor].', classes: ['qa-source-query', 'qa-source-query'], spans: ['12', '[pendiente de confirmación del proveedor]']}
      ];
      for (const annotation of annotations) {
        if (!draft.includes(annotation.before) || !revised.includes(annotation.after)) continue;
        const span = annotation.spans?.[index] || (index === 0 ? annotation.before : annotation.after);
        const start = text.indexOf(span);
        if (start < 0) continue;
        p.replaceChildren(text.slice(0, start), element('mark', span, annotation.classes[index]), text.slice(start + span.length));
      }
      part.append(element('p', label, 'version-label'), p);
      pair.append(part);
    }
    return pair;
  }

  function renderComparisonPreview() {
    const preview = get('qa-specimen');
    if (!preview) return;
    const specifications = sections.find(section => section.id === 'case-spec');
    const [source, draft, revised] = specifications.paragraphs[0];
    const pair = comparison(draft, revised);
    preview.append(pair);
    get('qa-summary-en').append(paragraph(source, 'en-GB'));
    get('qa-summary-outcome').textContent = specifications.finding.outcome;
    get('qa-summary-reason').textContent = specifications.finding.reason;
  }

  function render(mode) {
    const opened = new Set([...reader.querySelectorAll('details[open]')].map(detail => detail.id));
    get('case-view-title').textContent = modes[mode];
    get('case-view-note').textContent = mode === 'compare'
      ? 'Changed wording appears side by side or in sequence.'
      : 'Complete fictional product listing.';
    for (const button of controls.querySelectorAll('button')) {
      button.setAttribute('aria-pressed', String(button.value === mode));
    }

    reader.replaceChildren(...sections.map(section => {
      const row = element('section', '', 'document-section');
      row.id = section.id;
      const title = element('h3', mode === 'en' ? section.title : section.es);
      title.lang = mode === 'en' ? 'en-GB' : 'es';
      title.tabIndex = -1;
      row.append(title);
      for (const [source, draft, revised = draft] of section.paragraphs) {
        row.append(mode === 'compare' && draft !== revised
          ? comparison(draft, revised)
          : paragraph(mode === 'en' ? source : mode === 'es' ? draft : revised, mode === 'en' ? 'en-GB' : 'es'));
      }
      if (section.finding) {
        const {title, outcome, reason, evidence} = section.finding;
        const detail = element('details', '', 'review-note');
        detail.id = 'decision-' + section.id;
        detail.open = opened.has(detail.id);
        detail.append(element('summary', title), element('p', outcome, 'decision-outcome'),
          element('p', reason), element('p', evidence, 'case-evidence'));
        const returns = element('div', '', 'case-links');
        returns.append(link('Return to quality report', 'report'), link('Return to document controls', 'case-versions'));
        detail.append(returns);
        row.append(detail);
      }
      return row;
    }));
  }

  for (const section of sections) {
    get('case-contents').append(link(section.title, section.id));
    if (section.finding) {
      const item = element('li');
      item.append(link(section.finding.title, 'decision-' + section.id), element('span', section.finding.outcome));
      get('case-results').append(item);
    }
  }

  controls.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (button && button.getAttribute('aria-pressed') !== 'true') render(button.value);
  });
  get('case-print').addEventListener('click', () => window.print());
  renderComparisonPreview();
  render('compare');
})();

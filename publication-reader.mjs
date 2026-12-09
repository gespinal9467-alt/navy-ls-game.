import * as pdfjs from './pdfjs/pdf.mjs';

const base = new URL('./pdfjs/', import.meta.url);
pdfjs.GlobalWorkerOptions.workerSrc = new URL('pdf.worker.mjs', base).href;

export async function readPublication(ui, entry, source, startPage) {
  const {el, btn, panel} = ui;
  const toolbar = el('div', '', panel);
  toolbar.className = 'reader-tools';
  const status = el('p', 'Opening PDF…', panel);
  status.setAttribute('role', 'status');
  const passage = el('p', '', panel);
  passage.className = 'reader-passage';
  const paper = el('div', '', panel);
  paper.className = 'reader-paper';
  const canvas = el('canvas', '', paper);
  canvas.className = 'publication-page';
  canvas.setAttribute('aria-label', 'Original publication page');
  const key = 'ls121-reader:' + entry.id;
  let resume = {};
  try { resume = JSON.parse(localStorage.getItem(key)) || {}; } catch {}
  const task = pdfjs.getDocument({
    ...(source instanceof Blob ? {data: new Uint8Array(await source.arrayBuffer())} : {url: source}),
    cMapUrl: new URL('cmaps/', base).href,
    standardFontDataUrl: new URL('standard_fonts/', base).href,
    wasmUrl: new URL('wasm/', base).href,
    disableRange: true,
    isEvalSupported: false
  });
  let disposed = false;
  let revision = 0;
  let render;
  let speaking = 0;
  const speech = globalThis.speechSynthesis;
  function stop() {
    speaking++;
    speech?.cancel();
    passage.replaceChildren();
  }
  const cleanup = () => {
    if (canvas.isConnected && !panel.hidden) return;
    disposed = true;
    observer.disconnect();
    render?.cancel();
    stop();
    task.destroy().catch(() => {});
  };
  const observer = new MutationObserver(cleanup);
  observer.observe(panel, {childList:true, attributes:true, attributeFilter:['hidden']});
  try {
    const pdf = await task.promise;
    if (disposed) return;
    const pageInput = el('input', '', el('label', 'Page', toolbar));
    pageInput.type = 'number';
    pageInput.min = 1;
    pageInput.max = pdf.numPages;
    const zoom = el('select', '', el('label', 'Zoom', toolbar));
    for (const amount of [75, 100, 125, 150, 200]) zoom.add(new Option(amount + '%', amount));
    zoom.value = 100;
    let pageNumber = 1;
    let pageText = '';
    function remember(update) {
      Object.assign(resume, update);
      try { localStorage.setItem(key, JSON.stringify(resume)); }
      catch { status.textContent += ' · Reading progress could not be saved'; }
    }
    async function show(number, continueSpeaking = false) {
      if (!continueSpeaking) stop();
      const generation = ++revision;
      render?.cancel();
      pageNumber = Math.max(1, Math.min(pdf.numPages, Math.trunc(Number(number)) || 1));
      pageInput.value = pageNumber;
      pageText = '';
      status.textContent = 'Page ' + pageNumber + ' of ' + pdf.numPages;
      remember({page:pageNumber});
      try {
        const page = await pdf.getPage(pageNumber);
        if (disposed || generation !== revision) return;
        const scale = Number(zoom.value) / 100;
        const viewport = page.getViewport({scale:scale * Math.min(devicePixelRatio || 1, 2)});
        canvas.width = Math.ceil(viewport.width);
        canvas.height = Math.ceil(viewport.height);
        canvas.style.width = (scale * 100) + '%';
        render = page.render({canvas, viewport});
        const [content] = await Promise.all([page.getTextContent(), render.promise]);
        if (disposed || generation !== revision) return;
        pageText = content.items.map(item => (item.str || '') + (item.hasEOL ? '\n' : ' ')).join('').trim();
        if (!pageText) status.textContent += ' · No searchable text on this page';
      } catch (error) {
        if (!disposed && generation === revision) status.textContent += ' · ' + error.message;
      }
    }
    pageInput.onchange = () => show(pageInput.value);
    zoom.onchange = () => show(pageNumber);
    btn(toolbar, 'Previous', () => show(pageNumber - 1));
    btn(toolbar, 'Next', () => show(pageNumber + 1));
    btn(toolbar, 'Bookmark page', () => {
      remember({bookmark:pageNumber});
      status.textContent = 'Bookmarked page ' + pageNumber;
    });
    btn(toolbar, 'Go to bookmark', () => resume.bookmark ? show(resume.bookmark) : status.textContent = 'No bookmark saved');
    const query = el('input', '', el('label', 'Find text after this page', toolbar));
    query.type = 'search';
    btn(toolbar, 'Find next page', async () => {
      const term = query.value.trim().toLowerCase();
      if (!term) return;
      stop();
      const generation = ++revision;
      render?.cancel();
      try {
        for (let offset = 1; offset <= pdf.numPages; offset++) {
          const number = (pageNumber + offset - 1) % pdf.numPages + 1;
          if (disposed || generation !== revision) return;
          if (offset % 10 === 1) status.textContent = 'Searching page ' + number + '…';
          const page = await pdf.getPage(number);
          const text = (await page.getTextContent()).items.map(item => item.str).join(' ').toLowerCase();
          if (disposed || generation !== revision) return;
          if (text.includes(term)) return show(number);
        }
        status.textContent = 'No searchable page contains that text.';
      } catch (error) {
        if (!disposed && generation === revision) status.textContent = 'Search stopped. ' + error.message;
      }
    });
    if (speech) {
      const rate = el('select', '', el('label', 'Narration speed', toolbar));
      for (const speed of [0.75, 1, 1.25, 1.5]) rate.add(new Option(speed + '×', speed));
      rate.value = 1;
      function narrate(chunks, index, session) {
        if (disposed || session !== speaking) return;
        if (index >= chunks.length) {
          if (pageNumber >= pdf.numPages) return;
          show(pageNumber + 1, true).then(() => {
            if (session === speaking && pageText) narrate(split(), 0, session);
          });
          return;
        }
        const text = chunks[index];
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.rate = Number(rate.value);
        passage.replaceChildren();
        el('mark', text, passage);
        utterance.onend = () => narrate(chunks, index + 1, session);
        utterance.onerror = event => {
          if (session === speaking) status.textContent = 'Narration stopped. ' + event.error;
        };
        speech.speak(utterance);
      }
      const split = () => pageText.match(/.{1,240}(?:\s|$)|\S+/gs) || [];
      btn(toolbar, 'Read aloud', () => {
        stop();
        if (pageText) narrate(split(), 0, speaking);
        else status.textContent = 'No narration text is available. Try a page with selectable text.';
      });
      btn(toolbar, 'Pause / resume', () => speech.paused ? speech.resume() : speech.pause());
      btn(toolbar, 'Stop', stop);
    }
    const download = el('a', 'Download original PDF', toolbar);
    download.href = source instanceof Blob ? URL.createObjectURL(source) : source;
    download.download = entry.filename;
    if (source instanceof Blob) {
      const release = new MutationObserver(() => {
        if (!disposed) return;
        URL.revokeObjectURL(download.href);
        release.disconnect();
      });
      release.observe(panel, {childList:true, attributes:true, attributeFilter:['hidden']});
    }
    await show(startPage || resume.page || 1);
  } catch (error) {
    if (!disposed) status.textContent = 'Unable to open the PDF. ' + error.message;
  }
}


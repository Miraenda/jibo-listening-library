'use strict';
/*
 * Listening Library — a 5x1 skill for Jibo (v1.5.0).
 *
 * Classic public-domain audiobooks (LibriVox recordings hosted on
 * archive.org), streamed straight from the internet — nothing is
 * bundled. Playback behaviour is v1.0.3's, which on-Jibo testing
 * proved out: every prefilled chapter is a single Ogg Vorbis file
 * addressed DIRECTLY on its archive.org storage node (no
 * archive.org/download redirect — the redirect was behind
 * v1.0.2's intermittent "no supported sources" failures), and a
 * prefilled chapter that fails to load is retried automatically
 * (up to 2 more times, ~2 seconds apart, with a cache-busting
 * ?retry=N query) before the error is shown. There is no format
 * fallback. Books the player adds play the single link they were
 * given, exactly as given, and are never retried.
 *
 * v1.1.0 is the redesign Miraenda approved from the mockups:
 *  - the shelf holds TWELVE prefilled books (the original two
 *    plus Pride and Prejudice, Frankenstein, Alice's Adventures
 *    in Wonderland, The Adventures of Sherlock Holmes, Jane Eyre,
 *    A Tale of Two Cities, Dracula, The Time Machine, Anne of
 *    Green Gables and The Picture of Dorian Gray — every one a
 *    solo LibriVox reading with OGG for every chapter);
 *  - the home screen shows books that look like books: covers
 *    with spines and gold lettering, six to a shelf, two shelves
 *    (twelve to a page; further books page like the chapters do);
 *  - chapters are cards, six to a page in a 3x2 grid, with a
 *    Home button, a red Quit, Page Up / Page Down, and the
 *    two-line LibriVox credit ("A LibriVox recording," / "Read
 *    by <reader>") centred on the page in the button row, each
 *    line centred on its own;
 *  - two themes: LIGHT (her purple/gold, the default) and DARK
 *    (the Jibo style: black, charcoal cards, white text), picked
 *    with a wordless control — a gold frame holding a white and
 *    a black square; only the picked square wears a gold outline;
 *    the picker's backing is dark purple in the light theme and
 *    plain black in the dark theme. The picker sits on the home
 *    and chapters screens, and the choice is saved;
 *  - the Add Book form takes OGG links ONLY (Jibo's player has
 *    no MP3 decoder): the link must end in .ogg;
 *  - there is NO splash screen: the skill opens straight onto
 *    the book shelves;
 *  - on the player, the book title is larger than it was and
 *    gold in both themes (still smaller than the chapter title).
 *
 * v1.2.0 changes only the catalog and the shelf order:
 *  - SIX more prefilled books (eighteen in all, 688 chapters):
 *    Wuthering Heights (Ruth Golding), Great Expectations (Mark
 *    F. Smith), Little Women (Abigail Rasmussen), The Scarlet
 *    Letter (Cori Samuel), Crime and Punishment (Expatriate) and
 *    The Brothers Karamazov (Tony Addison) — each a solo LibriVox
 *    reading with OGG for every chapter, on direct storage-node
 *    URLs like the first twelve, whose data is unchanged;
 *  - the shelf is ALPHABETIZED by title, ignoring a leading
 *    "A", "An" or "The" (Miraenda's rule: articles are real
 *    words, just not sort words — a book sorts by its first
 *    meaningful word). The sort is computed in allBooks(), so
 *    any book added to the catalog shelves itself correctly.
 *    Books the player adds keep their place after the prefilled
 *    shelf, exactly as before. Everything else — player, themes
 *    and picker, Add Book, chapter screens — is v1.1.0's.
 *
 * v1.3.0 is the design pass Miraenda approved from the second
 * mockup set (the eight fresh mocks + the 18-book home pages):
 *  - the home header is the fancy one: "Listening Library" in
 *    Pinyon Script (the font is bundled with the skill — see
 *    fonts/ and the @font-face rule in index.html), gold with a
 *    deeper-gold gilt offset, over a gold line–diamond–line
 *    divider, raised so the shelves start higher;
 *  - the home bottom row is Quit (bottom-left), Add Book
 *    immediately to its right, Page Up / Page Down on the right
 *    with the page count centred between Add Book and Page Up;
 *    EVERY button on the home, chapters and player screens is
 *    now 97px tall (the keyboard's keys and its Done/Cancel
 *    keep their size — there is no room to grow them);
 *  - the player's status read-out lives on a card: peach
 *    (#FAD0BD) in the light theme, the charcoal panel in the
 *    dark — STATUS, the state line and the chapter-position
 *    line, and NOTHING else: the old debug detail line (the
 *    network/ready-state readout) is gone;
 *  - Add Book PREPENDS https:// when the typed link has no
 *    scheme (the field and the keyboard now start empty — no
 *    seeded text); the OGG-only rule and its warning wording
 *    are unchanged;
 *  - a handful of misspelled chapter titles in the recordings'
 *    own metadata are corrected in the catalog (see
 *    build/generate-catalog.js TITLE_FIXES).
 *
 * v1.4.0 adds the theme splash Miraenda approved from the
 * splash mockup (superseding v1.1.0's no-splash opening and
 * its wordless in-skill picker):
 *  - the skill opens on a splash: "Listening Library" in the
 *    gold Pinyon Script with its gilt offset and divider,
 *    "Select your theme" in gold, two theme cards — Light and
 *    Dark, each drawn in its own theme's palette with six mini
 *    book covers in the catalog's own cover colours — and
 *    "Made by Miraenda" at the bottom. Tapping a card enters
 *    the shelves in that theme;
 *  - the theme is picked on the splash ONLY: the wordless
 *    picker is gone from the shelves and chapters screens;
 *  - the splash stands on the REMEMBERED theme (the choice is
 *    saved in the store, as before; first run defaults to
 *    Light), with no card pre-picked, and if nobody taps
 *    within 10 seconds the skill goes on into the shelves in
 *    that remembered theme on its own;
 *  - nothing else changes: books, chapters, the player, Add
 *    Book, the keyboards, saved books and the saved place all
 *    behave exactly as in v1.3.x.
 *
 * v1.4.1 changes one thing: the chapters screen's Home button
 * is now 97px tall, the same height as Quit, Page Up and Page
 * Down on that screen (it was 56px). Same place, label,
 * colours and behaviour — only the height.
 *
 * v1.4.2 changes one thing: that Home button at 97px tall
 * touched the very top of the screen, so it is now a sixth
 * shorter (97 -> 81px) with the reduction taken off the top —
 * its bottom edge stays exactly where it was and its top edge
 * now clears the top of the screen — and it is as wide as the
 * Quit button on the same screen (141 -> 221px), its left
 * edge unmoved. Nothing else changes.
 *
 * v1.4.3 swaps the chapters screen's Quit and Home buttons:
 * Quit moves up to the top-left spot Home had (221x81, top
 * edge at y=14.5, left edge at x=24.5), keeping its red, its
 * label and its exit behaviour; Home moves down to the
 * bottom-left spot Quit had, at Quit's exact size and place
 * (221x97, centred on x=147, y=648) — "make home the size
 * of the quit button" — keeping its purple, its '‹ Home'
 * label and its back-to-the-shelves behaviour. Page Up,
 * Page Down, the chapter cards and the credit do not move.
 *
 * The player screen changes too — no swap there, but it
 * gains two buttons and its Back moves: a red Quit at
 * the top-left, the size of its Back button (231x97),
 * its left edge on the status card's left margin (x=92)
 * — the same left line as Home below it — and its top
 * edge at y=14.5, leaving by the usual exit path, which
 * stops the playback; a '‹ Home' at the bottom-left,
 * Back-sized (231x97) in the chapters Home purple, its
 * left edge on the status card's left margin (x=92),
 * which stops the playback and goes to the shelves;
 * and Back itself
 * turns dark purple (PURPLE_DEEP, in both themes — red
 * is only for Quit) and moves to the bottom-right, its
 * right edge on the status card's right margin (x=1188).
 * Back keeps its size, label and behaviour. Prev and
 * Next do not move and keep their white in the dark
 * theme; in the light theme they turn light purple
 * (PURPLE_MID) instead of the dark PURPLE. Pause does
 * not change.
 *
 * v1.4.4 is Miraenda's corrections to the v1.4.3 player,
 * plus one chapters alignment:
 *  - the chapters Quit shifts right so its left edge
 *    lines up exactly with Home's left edge below it
 *    (centred on x=147, like Home) — size, top, red,
 *    label and behaviour unchanged, Home unmoved.
 *  - the player Back wears Home's colour in the light
 *    theme (PURPLE, #6A1B9A) — at #43105F it was way
 *    darker than Home; in the dark theme Back stays
 *    PURPLE_DEEP, which she says is fine there.
 *  - the player Prev and Next turn a lighter purple in
 *    the light theme (PURPLE_LIGHT, #C097D3 — the light
 *    purple of the Holiday Eyes menu buttons) with dark
 *    ink text; the dark theme's white Prev/Next are
 *    untouched.
 *  - the player Quit moves DOWN: its top edge sits at
 *    the book title's top margin (the 38px title centred
 *    on y=58 draws 45px tall, so its top is y=35.5; Quit
 *    tops at y=36, centred on y=84.5) — no higher than
 *    the "Crime and Punishment" text. Size, red, left
 *    edge (x=92) and behaviour unchanged.
 *  - the whole Prev/Pause/Next row moves IN toward
 *    Pause (Prev centred on x=290, Next on x=990 — even
 *    74px gaps either side of Pause, so the three read
 *    as one controls group) and UP toward the status
 *    card (centred on y=488: 48.5px below the card,
 *    58px above the bottom row — closer to the box
 *    than to Home/Back). Pause keeps its gold.
 *
 * v1.5.0 is the big catalog build (Dec 27, 2026) plus the
 * features Miraenda carried over from the Space version:
 *  - the catalog grows from 18 to SEVENTY-FIVE books (4,104
 *    chapters): the Space's 72 all-OGG books (the original 18
 *    unchanged among them), The Book of the Thousand Nights
 *    and a Night in Volumes 1-10 only (its Volumes 11-14 are
 *    MP3-only and left out), The Idiot in its complete OGG
 *    recording (Martin Geeson; Alia Makki and Jan Moorehouse —
 *    not the MP3-only Bruce Pirie Version 2), and The King in
 *    Yellow in its OGG Version 1 (Peter Yearsley; Maria
 *    Celano, Betsie Bush and Sandra). Five MP3-only books are
 *    held out entirely: Dead Souls, At the Mountains of
 *    Madness, The Call of Cthulhu, The Case of Charles
 *    Dexter Ward and The Shadow Over Innsmouth. See
 *    build/generate-catalog-v150.js for how every chapter
 *    list was grounded in the archive.org metadata API;
 *  - CURRENTLY READING gets a card on the splash and a
 *    screen of its own (redesigned in v1.5.1 — see below):
 *    the books in progress are listed there with their
 *    chapter, most recently played first, and tapping one
 *    resumes it at its saved place. Because the splash is
 *    there to be picked from, THE SPLASH NO LONGER
 *    AUTO-LAUNCHES — the 10-second wait is gone; the splash
 *    stands until a card is tapped;
 *  - EVERY BOOK KEEPS ITS OWN PLACE: the store now holds a
 *    per-book progress map (chapter + position in seconds,
 *    saved as it plays), so switching books never loses
 *    another book's place. The old single lastPos is kept
 *    alongside (it still drives the shelves' Continue bar)
 *    and seeds the map on first run. A book that is played
 *    to the end drops off Currently Reading;
 *  - the player's STATUS line shows ONLY "Playing" or
 *    "Paused" — no loading, buffering, network, stalled or
 *    error text ever. Failed loads still retry quietly,
 *    exactly as before; they just say nothing;
 *  - the player gains two small square buttons under Pause:
 *    "−" jumps 10 seconds back and "+" jumps 10 seconds
 *    forward within the chapter (clamped to its ends);
 *  - the shelves gain the Space's sorting and search: a
 *    controls row under the header with A–Z / Z–A / Author
 *    (by the author's last name) sort buttons — the pick is
 *    remembered — and a Search button that opens the
 *    keyboard to filter the shelf by title. No genre
 *    sorting. The controls row takes a slice off the
 *    covers' height; everything else on the shelves —
 *    header, Continue bar, bottom row — is unmoved.
 *  - covers with titles too long for four lines at the
 *    cover's 19px (a handful of the new books; two would
 *    have lost lines to the five-line cap) step their
 *    title down to 15px, then 13px, until it fits. Covers
 *    that fit at 19px — all eighteen originals among them —
 *    are drawn exactly as before.
 *
 * v1.5.1 (Dec 27, 2026) fixes the splash's Currently
 * Reading design, which Miraenda rejected in its v1.5.0
 * form (the in-progress books listed on the splash itself).
 * The splash now carries THREE CARDS in a row, shrunk to
 * fit, exactly as the Space version does: Light, Dark, and
 * a third card labelled "Currently Reading" (drawn in the
 * current theme's palette, its panel holding the mini
 * covers of the books in progress). No book list stands on
 * the splash. Tapping the Currently Reading card opens a
 * separate Currently Reading screen — styled like the
 * chapters screen, with its list of in-progress books and
 * chapters, a small ✕ on each row to take a book off the
 * list, and a ‹ Back to the splash. Everything else is
 * v1.5.0 exactly as built.
 *
 * The player screen's STATUS line reports only "Playing" or
 * "Paused" (v1.5.0) — never what the network is doing.
 *
 * The screen is drawn with PIXI (Jibo's face renderer) on a
 * 1280x720 view, following the Petal Power skill's structure.
 * Playback uses an HTML5 Audio element — the skill page is a
 * Chromium webview, so the element exists in the page.
 * ES2015 only (Jibo is Chrome 53 / Node 6).
 */
const fs = require('fs');
const path = require('path');
const jibo = require('jibo');
const { BeSkill } = require('@be/be-framework');
const { BOOKS } = require('./catalog');
/* Jibo's PIXI is a runtime global; read it in open(), when the face
   renderer is up — not at module load (per the working skill examples). */
let PIXI = null;

/* ================= Colours (the family palette) ================= */
const PURPLE = 0x6A1B9A, PURPLE_DEEP = 0x43105F, PURPLE_MID = 0x8E44AD;
/* The lighter purple of the Holiday Eyes menu buttons —
   the player Prev/Next wear it in the light theme (v1.4.4). */
const PURPLE_LIGHT = 0xC097D3;
const GOLD = 0xC9A227, GOLD_DEEP = 0x9A7B14;
const BG = 0xF3EAF9, CREAM = 0xFAF0D7, PAPER = 0xFFFAF0;
const INK = 0x2E103F, DIM = 0x6D5A7A;
const LILAC = 0xEAD9FB, LILAC_DIM = 0xD9C2F2;
const GOOD = 0x2E7D32, BAD = 0xB23A1D, WHITE = 0xFFFFFF, BLACK = 0x000000;
/* Every Quit button wears this deep red, as in Petal Power. */
const QUIT_RED = 0xA31621;
const FONT_HEAD = 'Proxima Nova Soft', FONT_BODY = 'Proxima Nova';
/* The home header's fancy script. The font ships with the skill
   (fonts/PinyonScript-Regular.ttf, loaded by the @font-face rule
   in index.html); until it loads, the header draws in the
   fallback font and open() redraws the shelves when it arrives. */
const FONT_SCRIPT = 'Pinyon Script';
/* The light player status card's peach (the website's peach). */
const PEACH = 0xFAD0BD;

const W = 1280, H = 720;
const BOOKS_PER_PAGE = 12;
const CHAPTERS_PER_PAGE = 6;

/* Per-theme colours. Light is Miraenda's purple/gold (the
   default); dark is the Jibo style from the dark mockup. Book
   covers keep their own colours in both themes. */
function palette(theme) {
  if (theme === 'dark') {
    return {
      bg: BLACK, bgCircle1: 0xFFFFFF, bgCircle2: 0xFFFFFF, bgAlpha: 0.04,
      head: WHITE, rule: 0x3A3A40, ink: WHITE, dim: 0xB8B8BE, credit: 0xB8B8BE,
      card: 0x1A1A1E, cardEdge: 0x3A3A40,
      btnFill: WHITE, btnColor: 0x111111,
      pageFill: WHITE, pageColor: 0x111111,
      pageDimFill: 0x2A2A2E, pageDimColor: 0x777777,
      fieldFill: 0x1A1A1E, statusLabel: GOLD,
      statusFill: 0x1A1A1E, statusEdge: 0x3A3A40
    };
  }
  return {
    bg: BG, bgCircle1: PURPLE, bgCircle2: GOLD, bgAlpha: -1, /* light uses its own alphas below */
    head: PURPLE, rule: GOLD, ink: INK, dim: DIM, credit: DIM,
    card: PAPER, cardEdge: GOLD,
    btnFill: PURPLE, btnColor: CREAM,
    pageFill: PURPLE, pageColor: CREAM,
    pageDimFill: LILAC_DIM, pageDimColor: DIM,
    fieldFill: CREAM, statusLabel: GOLD_DEEP,
    statusFill: PEACH, statusEdge: 0
  };
}

/* A "#RRGGBB" catalog cover colour as a PIXI number. */
function coverNum(book) {
  if (book && typeof book.cover === 'string') {
    const n = parseInt(book.cover.slice(1), 16);
    if (isFinite(n)) return n;
  }
  return PURPLE;
}
/* A darker shade of a colour, for book spines. */
function shadeNum(n, f) {
  const r = Math.floor(((n >> 16) & 255) * f), g = Math.floor(((n >> 8) & 255) * f), b = Math.floor((n & 255) * f);
  return (r << 16) | (g << 8) | b;
}

/* ================= Small helpers ================= */
function makeText(str, size, color, opts) {
  opts = opts || {};
  const style = { fontFamily: opts.font || FONT_HEAD, fontSize: size, fill: color,
    fontWeight: opts.weight || 'bold', align: opts.align || 'center' };
  if (opts.wrap) { style.wordWrap = true; style.wordWrapWidth = opts.wrap; }
  if (opts.lineHeight) style.lineHeight = opts.lineHeight;
  if (opts.fstyle) style.fontStyle = opts.fstyle;
  const t = new PIXI.Text(str, style);
  t.anchor.set(0.5, 0.5);
  return t;
}
function roundRect(g, x, y, w, h, r) { g.drawRoundedRect(x, y, w, h, r); return g; }
function clearLayer(layer) {
  while (layer.children.length) layer.removeChild(layer.children[0]);
}
/* Greedy word-wrap, returning the line strings (as in Petal Power). */
function wrapTextLines(text, fontSize, wrapWidth) {
  const cpl = Math.max(4, Math.floor(wrapWidth / (fontSize * 0.50)));
  const words = String(text).split(/\s+/);
  const lines = [];
  let cur = '';
  words.forEach(function (wd) {
    const need = cur === '' ? wd.length : cur.length + 1 + wd.length;
    if (need > cpl && cur !== '') { lines.push(cur); cur = wd; }
    else { cur = cur === '' ? wd : cur + ' ' + wd; }
  });
  if (cur !== '') lines.push(cur);
  return lines.length ? lines : [''];
}
function fmtTime(sec) {
  if (!isFinite(sec) || sec === null || sec === undefined || sec < 0) return '--:--';
  const s = Math.floor(sec);
  const m = Math.floor(s / 60);
  const r = s % 60;
  return m + ':' + (r < 10 ? '0' : '') + r;
}
/* The shelf sort (v1.2.0): A–Z by title, ignoring a leading
   "A", "An" or "The" — the book sorts by its first meaningful
   word. Returns a NEW array; the catalog itself is never
   reordered, so this rule holds whatever order the catalog
   data is in, and any future book shelves itself correctly. */
function shelfSortKey(title) {
  return String(title || '').replace(/^(a|an|the)\s+/i, '').toLowerCase();
}
function shelfSorted(books) {
  return books.slice().sort(function (a, b) {
    const ka = shelfSortKey(a.title), kb = shelfSortKey(b.title);
    if (ka < kb) return -1;
    if (ka > kb) return 1;
    const ta = String(a.title || '').toLowerCase(), tb = String(b.title || '').toLowerCase();
    return ta < tb ? -1 : ta > tb ? 1 : 0;
  });
}
function pageCount(total, perPage) { return Math.max(1, Math.ceil(total / perPage)); }
/* The Space's other two shelf orders (v1.5.0): Z–A is the
   A–Z order reversed; Author sorts by the author's LAST
   name (surname), ties falling back to the title rule. */
function authorSortKey(book) {
  const parts = String((book && book.author) || '').replace(/\s+/g, ' ').trim().split(' ');
  return (parts[parts.length - 1] || '').toLowerCase();
}
function sortBooks(books, mode) {
  if (mode === 'za') return shelfSorted(books).reverse();
  if (mode === 'author') {
    return books.slice().sort(function (a, b) {
      const ka = authorSortKey(a), kb = authorSortKey(b);
      if (ka < kb) return -1;
      if (ka > kb) return 1;
      const ta = shelfSortKey(a.title), tb = shelfSortKey(b.title);
      if (ta < tb) return -1;
      if (ta > tb) return 1;
      return 0;
    });
  }
  return shelfSorted(books);
}
function clampPage(page, pages) {
  if (page >= pages) return pages - 1;
  if (page < 0) return 0;
  return page;
}
const NET_STATES = ['NETWORK_EMPTY', 'NETWORK_IDLE', 'NETWORK_LOADING', 'NETWORK_NO_SOURCE'];
const READY_STATES = ['HAVE_NOTHING', 'HAVE_METADATA', 'HAVE_CURRENT_DATA', 'HAVE_FUTURE_DATA', 'HAVE_ENOUGH_DATA'];
const ERR_NAMES = { 1: 'MEDIA_ERR_ABORTED', 2: 'MEDIA_ERR_NETWORK', 3: 'MEDIA_ERR_DECODE', 4: 'MEDIA_ERR_SRC_NOT_SUPPORTED' };

/* ================= The skill ================= */
class ListeningLibrary extends BeSkill {
  constructor() {
    super(...arguments);
    this.closed = false;
    this.timeouts = [];
    this.screen = 'splash';
    /* v1.5.0: the splash no longer auto-launches — it is
       there to be picked from, so it stands until a card is
       tapped. (Through v1.4.4 a 10-second timer took an idle
       splash on into the shelves.) */
    this._dataDir = null; /* tests point this at a scratch folder */
    /* saved store (Knowledge folder): books the player added,
       where they left off IN EACH BOOK (v1.5.0: a per-book
       progress map; lastPos is kept as the most recent entry
       for the shelves' Continue bar), the theme they picked,
       and their shelf sort */
    this.store = { userBooks: [], lastPos: null, theme: 'light', progress: {}, sort: 'az' };
    this.theme = 'light';
    this.sortMode = 'az'; /* 'az' | 'za' | 'author' */
    this.searchQuery = '';
    /* browsing state */
    this.bookPage = 0;
    this.chapterPage = 0;
    this.readingPage = 0; /* Currently Reading screen (v1.5.1) */
    this.currentBook = null;
    this.currentChapter = 0;
    /* playback state */
    this.audio = null;
    this.playing = false;
    /* the current chapter's single source (the prefilled books
       are OGG-only; added books carry the one link they were
       given) and its format, for the STATUS line */
    this.audioSources = null;
    this.audioSourceIdx = 0;
    this.currentFormat = null;
    this.playAttempt = 0;
    /* v1.5.0: a resume position (seconds into the chapter)
       waiting for the audio element to be ready to take it,
       and the clock for throttling progress saves */
    this.pendingSeek = 0;
    this.lastProgressSave = 0;
    /* automatic-retry state (prefilled chapters only): how many
       retries the current chapter load has used, which load the
       last handled failure belonged to, and the wait between
       attempts (a field, not a constant, so tests can shorten it) */
    this.retryCount = 0;
    this.failureSeq = 0;
    this.retryDelayMs = 2000;
    this.statusTimer = null;
    this.statusText = null;
    this.detailText = null;
    this.posText = null;
    this.playPauseText = null;
    this.chapterTitleText = null;
    /* add-a-book form state */
    this.formTitle = '';
    this.formUrl = '';
    this.formError = '';
    /* keyboard state */
    this.kbText = '';
    this.kbShift = false;
    this.kbTarget = 'title'; /* 'title' | 'url' */
    this.kbKeys = [];
    this.kbDisplay = null;
    /* layers */
    this.bgG = null;
    this.splashLayer = null; this.readingLayer = null;
    this.booksLayer = null; this.chaptersLayer = null; this.playerLayer = null;
    this.addLayer = null; this.kbLayer = null;
  }

  later(fn, ms) { const id = setTimeout(fn, ms); this.timeouts.push(id); return id; }
  pal() { return palette(this.theme); }

  open(result) {
    const self = this;
    this.closed = false;
    if (this.view) return; /* already open (framework refresh) */
    PIXI = global.PIXI;
    const views = jibo.face && jibo.face.views;
    if (!views || !views.createView || !views.changeView || !PIXI) {
      this.exit({ noElementsOfSurprise: true });
      return;
    }
    this.view = views.createView('View', {
      viewConfig: { type: 'View', id: 'listening-library', category: 'gui', ignoreSwipeDown: true, transitionStageOnly: true },
      componentConfigs: []
    });
    if (!this.view) { this.exit({ noElementsOfSurprise: true }); return; }
    /* Keep this skill's own screens stacked as one view, so
       swipe-down leaves the skill instead of popping screens. */
    try { this.view.viewStateStacked = true; } catch (e) {}
    this.view.addAction(views.ActionData.CALLBACK, { callback: function () {
      self.exit({ noElementsOfSurprise: true });
    } }, true, false, views.GESTURE.SWIPE_DOWN);
    views.changeView({ addView: this.view, transitionOpen: views.TRANSITION.IN, transitionClose: views.TRANSITION.OUT },
      function () {},
      function () {},
      function () {
        if (self.closed) return;
        self.buildStage();
        self.loadStore();
        /* v1.4.0: the skill opens on the theme splash. The
           background buildStage just drew used the default
           theme — the store is loaded now, so draw it again
           and the splash stands on the remembered theme. */
        self.drawBackground();
        self.buildSplash();
        self.showLayer('splash');
        self.loadHeaderFont();
      });
  }

  close(done) {
    this.closed = true;
    this.stopAudio(true);
    if (this.statusTimer) { clearInterval(this.statusTimer); this.statusTimer = null; }
    this.timeouts.forEach(function (id) { clearTimeout(id); });
    this.timeouts = [];
    const finish = function () { done(); };
    this.view = null;
    try {
      jibo.face.views.changeView({ removeAll: true, leaveEmpty: true }, finish, finish);
    } catch (e) { finish(); }
  }

  quitSkill() { this.exit({ noElementsOfSurprise: true }); }

  /* ---------- saved books + place + theme: the Knowledge folder ---------- */
  dataDir() {
    if (this._dataDir) return this._dataDir;
    const name = (this.assetPack || '@be/listening-library').slice(4);
    return path.join('/opt/jibo/Knowledge', name);
  }
  storePath() { return path.join(this.dataDir(), 'listening-library.json'); }

  loadStore() {
    let data = null;
    try { data = JSON.parse(fs.readFileSync(this.storePath(), 'utf8')); } catch (e) {}
    if (data && typeof data === 'object') {
      this.store = {
        userBooks: Array.isArray(data.userBooks) ? data.userBooks : [],
        lastPos: (data.lastPos && typeof data.lastPos === 'object') ? data.lastPos : null,
        theme: data.theme === 'dark' ? 'dark' : 'light',
        progress: (data.progress && typeof data.progress === 'object' && !Array.isArray(data.progress)) ? data.progress : {},
        sort: (data.sort === 'za' || data.sort === 'author') ? data.sort : 'az'
      };
    }
    /* v1.5.0 migration: a store saved by an older version has
       only the single lastPos — seed the per-book map from it
       so the listener's place survives the upgrade. */
    const lp = this.store.lastPos;
    if (lp && lp.book && !this.store.progress[lp.book]) {
      this.store.progress[lp.book] = {
        chapter: (typeof lp.chapter === 'number') ? lp.chapter : 0, pos: 0, updated: 0
      };
    }
    this.theme = this.store.theme === 'dark' ? 'dark' : 'light';
    this.sortMode = this.store.sort;
  }

  saveStore() {
    this.store.theme = this.theme;
    this.store.sort = this.sortMode;
    try {
      try { fs.mkdirSync(this.dataDir()); } catch (e) { /* already there */ }
      fs.writeFileSync(this.storePath(), JSON.stringify(this.store));
    } catch (e) { /* a failed save must never break the skill */ }
  }

  /* A sort button was tapped (v1.5.0): remember the pick
     and redraw the shelves from the first page. */
  setSortMode(mode) {
    if (mode !== 'az' && mode !== 'za' && mode !== 'author') return;
    this.sortMode = mode;
    this.store.sort = mode;
    this.saveStore();
    this.bookPage = 0;
    this.buildBooks();
  }

  setTheme(theme) {
    if (theme !== 'light' && theme !== 'dark') return;
    if (theme === this.theme) return;
    this.theme = theme;
    this.saveStore();
    this.drawBackground();
    /* rebuild whichever screen is showing so the whole
       screen follows the new theme */
    if (this.screen === 'books') this.buildBooks();
    else if (this.screen === 'chapters') this.buildChapters();
    else if (this.screen === 'player') this.buildPlayer();
    else if (this.screen === 'add') this.buildAdd();
    else if (this.screen === 'reading') this.buildReading();
    else if (this.screen === 'splash') this.buildSplash();
  }

  /* ---------- the theme splash (v1.4.0; the auto-launch
     removed in v1.5.0; three cards since v1.5.1) ---------- */
  /* The splash Miraenda approved from the mockup: the gold
     script title with its gilt offset and line–diamond–line
     divider, "Select your theme" in gold, the cards — and
     "Made by Miraenda" at the bottom. The splash stands on
     the remembered theme (the background behind it is that
     theme's); no card is pre-picked.
     v1.5.1: the splash carries THREE CARDS in a row, shrunk
     to fit all three, in the middle of the splash, clear of
     the owl — the Light and Dark theme cards (each drawn in
     its own theme's palette, with six mini book covers in
     the catalog's own cover colours) and a third card
     labelled "Currently Reading", exactly as the Space
     version has it. NO book list stands on the splash:
     tapping the Currently Reading card opens its own
     screen. The splash NO LONGER AUTO-LAUNCHES (v1.5.0):
     the v1.4.0 10-second wait is gone and the splash stands
     until a card is tapped. */
  buildSplash() {
    const layer = this.splashLayer;
    if (!layer) return;
    clearLayer(layer);

    const shadow = makeText('Listening Library', 120, GOLD_DEEP, { font: FONT_SCRIPT, weight: 'normal' });
    shadow.position.set(642, 102);
    layer.addChild(shadow);
    const title = makeText('Listening Library', 120, GOLD, { font: FONT_SCRIPT, weight: 'normal' });
    title.position.set(640, 100);
    title.isSplashTitle = true;
    layer.addChild(title);
    const div = new PIXI.Graphics();
    div.beginFill(GOLD);
    div.drawRect(420, 150, 190, 4);
    div.drawRect(670, 150, 190, 4);
    div.endFill();
    layer.addChild(div);
    const diamond = new PIXI.Graphics();
    diamond.beginFill(GOLD); diamond.drawRect(-5, -5, 10, 10); diamond.endFill();
    diamond.position.set(640, 152);
    diamond.rotation = Math.PI / 4;
    layer.addChild(diamond);

    const pick = makeText('Select your theme', 46, GOLD);
    pick.position.set(640, 216);
    layer.addChild(pick);

    /* the three cards, in the middle of the splash */
    this.drawSplashCard(layer, 250, 'light', 432, 300);
    this.drawSplashCard(layer, 640, 'dark', 432, 300);
    this.drawReadingCard(layer, 1030, 432);

    const credit = makeText('Made by Miraenda', 27, this.pal().head,
      { font: FONT_BODY, weight: 'normal' });
    credit.position.set(640, 662);
    layer.addChild(credit);
  }

  /* One theme card on the splash, drawn in that theme's own
     palette: the theme's card fill and edge, its name in the
     theme's heading colour, and a panel in the theme's
     background colour holding six mini covers — the first six
     books of the catalog, in the covers' own colours, which
     keep their colours in both themes. Tapping the card picks
     that theme and enters the skill. v1.5.1: the cards are
     shrunk (350x300) so the third card fits beside them. */
  drawSplashCard(layer, cx, themeName, cy, ch) {
    const self = this;
    const p = palette(themeName);
    const cw = 350;
    const c = new PIXI.Container();
    c.position.set(cx, cy);
    c.isSplashCard = true;
    c.splashTheme = themeName;
    const g = new PIXI.Graphics();
    g.lineStyle(3, p.cardEdge, 1);
    g.beginFill(p.card);
    roundRect(g, -cw / 2, -ch / 2, cw, ch, 18);
    g.endFill();
    /* the panel the mini shelves sit on: the theme's own
       background colour */
    g.beginFill(p.bg);
    roundRect(g, -138, -76, 276, 188, 12);
    g.endFill();
    c.addChild(g);
    const label = makeText(themeName === 'dark' ? 'Dark' : 'Light', 40, p.head);
    label.position.set(0, -110);
    c.addChild(label);
    const firstSix = BOOKS.slice(0, 6);
    for (let i = 0; i < firstSix.length; i++) {
      const col = i % 3, row = Math.floor(i / 3);
      this.drawMiniCover(c, firstSix[i], -88 + col * 88, row === 0 ? -34 : 58, 76, 80);
    }
    c.interactive = true; c.buttonMode = true;
    c.hitArea = new PIXI.Rectangle(-cw / 2, -ch / 2, cw, ch);
    c.on('pointerdown', function () { c.scale.set(0.97, 0.97); });
    c.on('pointerup', function () { c.scale.set(1, 1); });
    c.on('pointerupoutside', function () { c.scale.set(1, 1); });
    c.on('pointertap', function () { self.chooseTheme(themeName); });
    layer.addChild(c);
    return c;
  }

  /* The third splash card (v1.5.1): CURRENTLY READING, the
     same size and shape as the theme cards, drawn in the
     CURRENT theme's palette — the splash stands on the
     remembered theme. Its panel holds the mini covers of
     the books in progress (up to three, most recently
     played first), or a short note when nothing is in
     progress. Tapping the card opens the Currently Reading
     screen; the list itself never stands on the splash. */
  drawReadingCard(layer, cx, cy) {
    const self = this;
    const p = this.pal();
    const cw = 350, ch = 300;
    const c = new PIXI.Container();
    c.position.set(cx, cy);
    c.isReadingCard = true;
    const g = new PIXI.Graphics();
    g.lineStyle(3, p.cardEdge, 1);
    g.beginFill(p.card);
    roundRect(g, -cw / 2, -ch / 2, cw, ch, 18);
    g.endFill();
    g.beginFill(p.bg);
    roundRect(g, -138, -76, 276, 188, 12);
    g.endFill();
    c.addChild(g);
    const label = makeText('Currently Reading', 32, p.head);
    label.position.set(0, -110);
    c.addChild(label);
    const reading = this.currentlyReading();
    if (reading.length) {
      const shown = reading.slice(0, 3);
      const startX = -(shown.length - 1) * 44;
      for (let i = 0; i < shown.length; i++) {
        this.drawMiniCover(c, shown[i].book, startX + i * 88, 18, 76, 80);
      }
    } else {
      const none = makeText('No books in progress', 22, p.dim,
        { font: FONT_BODY, weight: 'normal' });
      none.position.set(0, 18);
      c.addChild(none);
    }
    c.interactive = true; c.buttonMode = true;
    c.hitArea = new PIXI.Rectangle(-cw / 2, -ch / 2, cw, ch);
    c.on('pointerdown', function () { c.scale.set(0.97, 0.97); });
    c.on('pointerup', function () { c.scale.set(1, 1); });
    c.on('pointerupoutside', function () { c.scale.set(1, 1); });
    c.on('pointertap', function () { self.openReading(); });
    layer.addChild(c);
    return c;
  }

  /* A mini book cover for the splash cards: the same spine /
     front / gold-frame treatment as the shelf covers, at
     splash-card size and without lettering. */
  drawMiniCover(parent, book, cx, cy, bw, bh) {
    const cover = coverNum(book);
    bw = bw || 84; bh = bh || 88;
    const g = new PIXI.Graphics();
    g.beginFill(shadeNum(cover, 0.55)); roundRect(g, cx - bw / 2, cy - bh / 2, bw, bh, 5); g.endFill();
    g.beginFill(cover); roundRect(g, cx - bw / 2 + 10, cy - bh / 2, bw - 10, bh, 5); g.endFill();
    g.beginFill(cover); g.drawRect(cx - bw / 2 + 10, cy - bh / 2, 5, bh); g.endFill();
    g.lineStyle(2, GOLD, 1); g.beginFill(cover, 0);
    roundRect(g, cx - bw / 2, cy - bh / 2, bw, bh, 5); g.endFill();
    g.lineStyle(1, GOLD, 1); g.beginFill(cover, 0);
    roundRect(g, cx - bw / 2 + 7, cy - bh / 2 + 6, bw - 14, bh - 12, 3); g.endFill();
    parent.addChild(g);
  }

  /* The books in progress (v1.5.0): every store.progress
     entry that still names a real book and a real chapter,
     most recently played first. Each entry carries its book,
     chapter index and position in seconds. */
  currentlyReading() {
    const out = [];
    const prog = this.store.progress || {};
    const self = this;
    Object.keys(prog).forEach(function (id) {
      const p = prog[id];
      if (!p || typeof p.chapter !== 'number') return;
      const book = self.findBook(id);
      if (!book || !book.chapters[p.chapter]) return;
      out.push({ book: book, chapter: p.chapter, pos: p.pos || 0, updated: p.updated || 0 });
    });
    out.sort(function (a, b) { return b.updated - a.updated; });
    return out;
  }

  /* The splash's Currently Reading card was tapped: open
     its screen (v1.5.1). */
  openReading() {
    this.readingPage = 0;
    this.buildReading();
    this.showLayer('reading');
  }

  /* ---------- Currently Reading (v1.5.1) ---------- */
  /* The screen behind the splash's third card, styled like
     the chapters screen — red Quit at the top-left, the
     title and its rule — with the theme of the moment. The
     books in progress stand as wide rows (title and
     chapter), most recently played first, five to a page
     with Page Up / Page Down when there are more. Tapping
     a row resumes that book at its saved place; the small
     red ✕ at a row's right end takes the book off the list
     (its saved place is forgotten — removeFromReading). A
     book played to the end drops off by itself
     (clearProgress, v1.5.0). ‹ Back, bottom-left, returns
     to the splash. */
  buildReading() {
    const self = this;
    const p = this.pal();
    const layer = this.readingLayer;
    if (!layer) return;
    clearLayer(layer);

    this.button(layer, 147, 55, 221, 81, 'Quit', { fill: QUIT_RED, color: WHITE, size: 28 },
      function () { self.quitSkill(); });
    const t = makeText('Currently Reading', 42, p.head);
    t.position.set(640, 52);
    layer.addChild(t);
    const rule = new PIXI.Graphics();
    rule.beginFill(p.rule); rule.drawRect(24, 102, 1232, 3); rule.endFill();
    layer.addChild(rule);

    const reading = this.currentlyReading();
    const PER_PAGE = 5;
    const pages = Math.max(1, Math.ceil(reading.length / PER_PAGE));
    this.readingPage = clampPage(this.readingPage, pages);
    if (!reading.length) {
      const none = makeText('No books in progress yet.', 28, p.dim,
        { font: FONT_BODY, weight: 'normal' });
      none.position.set(640, 330);
      layer.addChild(none);
    } else {
      const start = this.readingPage * PER_PAGE;
      reading.slice(start, start + PER_PAGE).forEach(function (entry, i) {
        const cy = 168 + i * 84;
        const label = entry.book.title + ' — Chapter ' + (entry.chapter + 1) +
          ' of ' + entry.book.chapters.length;
        self.button(layer, 590, cy, 1020, 68, label,
          { fill: p.card, edge: p.cardEdge, color: p.ink, size: 24, wrap: 960 },
          function () { self.resumeBook(entry.book.id); });
        self.button(layer, 1152, cy, 56, 68, '✕',
          { fill: QUIT_RED, color: WHITE, size: 24 },
          function () { self.removeFromReading(entry.book.id); });
      });
    }

    this.button(layer, 147, 648, 221, 97, '‹ Back', { fill: p.btnFill, color: p.btnColor, size: 27 },
      function () { self.buildSplash(); self.showLayer('splash'); });
    if (reading.length > PER_PAGE) {
      this.pageButton(layer, 879, 648, 258, 'Page Up', this.readingPage > 0,
        function () { if (self.readingPage > 0) { self.readingPage--; self.buildReading(); } });
      this.pageButton(layer, 1138, 648, 215, 'Page Down', this.readingPage < pages - 1,
        function () { if (self.readingPage < pages - 1) { self.readingPage++; self.buildReading(); } });
    }
  }

  /* The ✕ on a Currently Reading row: forget the book's
     saved place so it leaves the list, then redraw the
     screen. (clearProgress also clears the shelves'
     Continue bar when this was the most recent book.) */
  removeFromReading(id) {
    this.clearProgress(id);
    this.buildReading();
  }

  /* A Currently Reading row was tapped: open that book at
     its saved chapter and position. The theme stays the
     remembered one — the splash is already standing on it. */
  resumeBook(id) {
    const entry = (this.store.progress || {})[id];
    const book = this.findBook(id);
    if (!book || !entry || !book.chapters[entry.chapter]) return;
    this.currentBook = book;
    this.playChapter(entry.chapter, entry.pos || 0);
  }

  /* A theme card was tapped: keep the choice (setTheme saves
     it) and go on into the shelves in that theme. */
  chooseTheme(theme) {
    if (theme !== 'light' && theme !== 'dark') return;
    this.setTheme(theme);
    this.enterSkill();
  }

  /* Leave the splash for the shelves, in the theme that is
     current. (Through v1.4.4 an idle splash also arrived
     here by timer; v1.5.0 waits for a tap.) */
  enterSkill() {
    this.buildBooks();
    this.showLayer('books');
  }

  /* ---------- the shelf: prefilled + added books, one shape ---------- */
  allBooks() {
    const mine = this.store.userBooks.map(function (u) {
      return { id: u.id, title: u.title, author: 'Added by you', reader: '',
        runtime: '', cover: '#6A1B9A', user: true, chapters: [{ title: u.title, url: u.url }] };
    });
    /* the prefilled shelf is sorted by the listener's pick
       (A–Z by default, v1.2.0's rule; Z–A and Author added
       in v1.5.0); books the player added follow it, in the
       order they were added, exactly as before */
    return sortBooks(BOOKS, this.sortMode).concat(mine);
  }
  findBook(id) {
    const all = this.allBooks();
    for (let i = 0; i < all.length; i++) if (all[i].id === id) return all[i];
    return null;
  }
  /* Save where the listener is (v1.5.0): EVERY book keeps
     its own place — a progress entry per book with its
     chapter and the position in seconds within it — so
     switching books never loses another book's place.
     lastPos still records the most recent book for the
     shelves' Continue bar. */
  savePosition(posSeconds) {
    if (!this.currentBook) return;
    const id = this.currentBook.id;
    const prev = (this.store.progress || {})[id];
    const pos = (typeof posSeconds === 'number' && isFinite(posSeconds) && posSeconds >= 0)
      ? Math.floor(posSeconds) : (prev ? (prev.pos || 0) : 0);
    if (!this.store.progress) this.store.progress = {};
    this.store.progress[id] = { chapter: this.currentChapter, pos: pos, updated: Date.now() };
    this.store.lastPos = { book: id, chapter: this.currentChapter };
    this.saveStore();
  }

  /* A book played to its very end is finished: it drops
     off Currently Reading (v1.5.0). */
  clearProgress(id) {
    if (this.store.progress) delete this.store.progress[id];
    if (this.store.lastPos && this.store.lastPos.book === id) this.store.lastPos = null;
    this.saveStore();
  }

  /* ---------- stage + shared drawing ---------- */
  buildStage() {
    const stage = this.view.stage;
    this.bgG = new PIXI.Graphics();
    stage.addChild(this.bgG);
    this.drawBackground();
    const mk = function () { const c = new PIXI.Container(); stage.addChild(c); return c; };
    this.splashLayer = mk();
    this.readingLayer = mk();
    this.booksLayer = mk();
    this.chaptersLayer = mk();
    this.playerLayer = mk();
    this.addLayer = mk();
    this.kbLayer = mk(); /* last: the keyboard sits on top */
  }

  drawBackground() {
    if (!this.bgG) return;
    const p = this.pal();
    const g = this.bgG;
    g.clear();
    g.beginFill(p.bg); g.drawRect(0, 0, W, H); g.endFill();
    if (this.theme === 'dark') {
      g.beginFill(p.bgCircle1, 0.04); g.drawCircle(110, 30, 300); g.endFill();
      g.beginFill(p.bgCircle2, 0.04); g.drawCircle(1190, 680, 320); g.endFill();
    } else {
      g.beginFill(PURPLE, 0.06); g.drawCircle(110, 30, 300); g.endFill();
      g.beginFill(GOLD, 0.10); g.drawCircle(1190, 680, 320); g.endFill();
    }
  }

  showLayer(name) {
    /* Leaving the player stops playback and releases the audio
       element — the book never plays on over another screen. */
    if (this.screen === 'player' && name !== 'player') this.stopAudio(true);
    this.screen = name;
    const map = { splash: this.splashLayer, reading: this.readingLayer, books: this.booksLayer,
      chapters: this.chaptersLayer, player: this.playerLayer, add: this.addLayer, kb: this.kbLayer };
    Object.keys(map).forEach(function (k) { if (map[k]) map[k].visible = (k === name); });
  }

  /* A tappable rounded button with centred text (Petal Power's
     button pattern). Returns the container. */
  button(layer, cx, cy, w, h, label, opts, fn) {
    opts = opts || {};
    const c = new PIXI.Container();
    c.position.set(cx, cy);
    const g = new PIXI.Graphics();
    if (opts.edge) g.lineStyle(2, opts.edge, 1);
    g.beginFill(opts.fill === undefined ? PURPLE : opts.fill);
    roundRect(g, -w / 2, -h / 2, w, h, 14); g.endFill();
    c.addChild(g);
    const t = makeText(label, opts.size || 30, opts.color === undefined ? CREAM : opts.color,
      { wrap: opts.wrap || 0, lineHeight: opts.lineHeight || 0 });
    c.addChild(t);
    c.interactive = true; c.buttonMode = true;
    c.hitArea = new PIXI.Rectangle(-w / 2, -h / 2, w, h);
    c.on('pointerdown', function () { c.scale.set(0.96, 0.96); });
    c.on('pointerup', function () { c.scale.set(1, 1); });
    c.on('pointerupoutside', function () { c.scale.set(1, 1); });
    c.on('pointertap', function () { fn(); });
    layer.addChild(c);
    return c;
  }

  /* A Page Up / Page Down button: solid in the theme's page
     colours when it can move, dimmed flat when it cannot.
     97px tall, like every button outside the keyboard (v1.3.0). */
  pageButton(layer, cx, cy, w, label, enabled, fn) {
    const p = this.pal();
    if (enabled) {
      return this.button(layer, cx, cy, w, 97, label,
        { fill: p.pageFill, color: p.pageColor, size: 27 }, fn);
    }
    const c = this.button(layer, cx, cy, w, 97, label,
      { fill: p.pageDimFill, color: p.pageDimColor, size: 27 }, function () {});
    c.interactive = false; c.buttonMode = false;
    return c;
  }

  heading(layer, title, sub) {
    const p = this.pal();
    const t = makeText(title, 54, p.head);
    t.position.set(640, 58);
    layer.addChild(t);
    const rule = new PIXI.Graphics();
    rule.beginFill(p.rule); rule.drawRect(560, 96, 160, 5); rule.endFill();
    layer.addChild(rule);
    if (sub) {
      const s = makeText(sub, 24, p.dim, { font: FONT_BODY, weight: 'normal' });
      s.position.set(640, 126);
      layer.addChild(s);
    }
  }

  /* The bundled header font loads asynchronously; when it
     arrives, redraw the shelves so the header picks it up. If
     it never arrives the header simply keeps the fallback
     font — the shelves work either way. */
  loadHeaderFont() {
    const self = this;
    try {
      if (typeof document !== 'undefined' && document.fonts && document.fonts.load) {
        document.fonts.load('84px "Pinyon Script"').then(function () {
          if (!self.closed && self.screen === 'books') self.buildBooks();
        }, function () {});
      }
    } catch (e) {}
  }

  /* The fancy home header (v1.3.0, approved from the fancy2 /
     18-book mocks): "Listening Library" in Pinyon Script, gold
     with a deeper-gold gilt offset behind it, over a gold
     line–diamond–line divider — raised as one block, so the
     shelves start higher than the old heading left them. */
  drawHomeHeader(layer) {
    const shadow = makeText('Listening Library', 84, GOLD_DEEP, { font: FONT_SCRIPT, weight: 'normal' });
    shadow.position.set(642, 54);
    layer.addChild(shadow);
    const t = makeText('Listening Library', 84, GOLD, { font: FONT_SCRIPT, weight: 'normal' });
    t.position.set(640, 52);
    t.isHomeHeader = true;
    layer.addChild(t);
    const g = new PIXI.Graphics();
    g.isHeaderDivider = true;
    g.beginFill(GOLD);
    g.drawRect(480, 87, 152, 3);
    g.drawRect(648, 87, 152, 3);
    g.endFill();
    layer.addChild(g);
    const diamond = new PIXI.Graphics();
    diamond.isHeaderDivider = true;
    diamond.beginFill(GOLD); diamond.drawRect(-4, -4, 8, 8); diamond.endFill();
    diamond.position.set(640, 88);
    diamond.rotation = Math.PI / 4;
    layer.addChild(diamond);
  }

  /* ---------- the book shelves ---------- */
  buildBooks() {
    const self = this;
    const p = this.pal();
    const layer = this.booksLayer;
    clearLayer(layer);
    this.drawHomeHeader(layer);

    /* Continue where you left off */
    const pos = this.store.lastPos;
    const posBook = pos ? this.findBook(pos.book) : null;
    const hasContinue = !!(posBook && posBook.chapters[pos.chapter]);
    if (hasContinue) {
      const label = 'Continue: ' + posBook.title + ' — ' + posBook.chapters[pos.chapter].title;
      this.button(layer, 640, 122, 1000, 40, label, { fill: GOLD, color: INK, size: 22, wrap: 950 },
        function () {
          self.openBook(posBook);
          const pr = (self.store.progress || {})[posBook.id];
          self.playChapter(pos.chapter, pr ? (pr.pos || 0) : 0);
        });
    }

    /* The sort + search controls row (v1.5.0, carried over
       from the Space): three sort buttons — A–Z, Z–A, Author
       (by surname) — with the current pick in gold, and a
       Search button that opens the keyboard to filter the
       shelf by title; with a search in force, a small ✕
       clears it. The row sits where the Continue bar sits
       when there is none, and just under it when there is.
       No genre sorting. */
    const ctlY = hasContinue ? 170 : 122;
    const sortBtn = function (cx, w, label, mode) {
      const active = self.sortMode === mode;
      self.button(layer, cx, ctlY, w, 40, label,
        active ? { fill: GOLD, color: INK, size: 20 } : { fill: p.btnFill, color: p.btnColor, size: 20 },
        function () { self.setSortMode(mode); });
    };
    const sortLab = makeText('Sort:', 20, p.dim, { font: FONT_BODY, weight: 'normal' });
    sortLab.position.set(102, ctlY);
    layer.addChild(sortLab);
    sortBtn(232, 120, 'A–Z', 'az');
    sortBtn(362, 120, 'Z–A', 'za');
    sortBtn(512, 160, 'Author', 'author');
    if (this.searchQuery) {
      this.button(layer, 972, ctlY, 64, 40, '✕', { fill: p.pageDimFill, color: p.pageDimColor, size: 20 },
        function () { self.searchQuery = ''; self.bookPage = 0; self.buildBooks(); });
    }
    const q = this.searchQuery;
    const searchLabel = q ? ('“' + (q.length > 12 ? q.slice(0, 12) + '…' : q) + '”') : 'Search';
    this.button(layer, 1150, ctlY, 180, 40, searchLabel, { fill: p.btnFill, color: p.btnColor, size: 20 },
      function () { self.openKeyboard('search'); });

    let books = this.allBooks();
    if (q) {
      const needle = q.toLowerCase();
      books = books.filter(function (b) { return String(b.title).toLowerCase().indexOf(needle) >= 0; });
    }
    const pages = pageCount(books.length, BOOKS_PER_PAGE);
    this.bookPage = clampPage(this.bookPage, pages);
    const start = this.bookPage * BOOKS_PER_PAGE;
    const here = Math.min(BOOKS_PER_PAGE, books.length - start);
    if (!books.length) {
      const none = makeText('No books match “' + q + '”', 28, p.dim, { font: FONT_BODY, weight: 'normal' });
      none.position.set(640, 400);
      layer.addChild(none);
    }

    /* six books to a shelf, two shelves to a page — the mock's
       grid: 165-wide covers starting at x=70, 195 apart. With a
       Continue bar showing, the shelves shift down and the
       books draw a touch shorter so everything still fits
       above the 97px bottom row. v1.5.0: the controls row
       takes its slice off the covers' height in both cases. */
    const BW = 165, X0 = 70, STEP = 195;
    const BH = hasContinue ? 176 : 192;
    const top0 = hasContinue ? 206 : 158;
    const ROWH = BH + 12 + 18; /* book + shelf bar + gap */
    for (let i = 0; i < here; i++) {
      const book = books[start + i];
      const col = i % 6, row = Math.floor(i / 6);
      const cx = X0 + BW / 2 + col * STEP;
      const top = top0 + row * ROWH;
      this.drawBookCover(layer, book, cx, top + BH / 2, BW, BH);
      if (col === 5 || i === here - 1) {
        /* the shelf bar under each row of books */
        const bar = new PIXI.Graphics();
        bar.beginFill(GOLD); bar.drawRect(70, top + BH, 1140, 7); bar.endFill();
        bar.beginFill(GOLD_DEEP); bar.drawRect(70, top + BH + 7, 1140, 5); bar.endFill();
        layer.addChild(bar);
      }
    }

    /* bottom row (v1.3.0 layout, all 97px tall): Quit at the
       bottom-left, Add Book immediately to its right, Page Up /
       Page Down on the right, the page count centred between
       Add Book and Page Up */
    this.button(layer, 120, 656, 168, 97, 'Quit', { fill: QUIT_RED, color: WHITE, size: 28 },
      function () { self.quitSkill(); });
    this.button(layer, 326, 656, 192, 97, 'Add Book', { fill: p.btnFill, color: p.btnColor, size: 28 },
      function () { self.formError = ''; self.buildAdd(); self.showLayer('add'); });
    if (pages > 1) {
      const pl = makeText((this.bookPage + 1) + ' / ' + pages, 24, p.dim, { font: FONT_BODY, weight: 'normal' });
      pl.position.set(640, 656);
      layer.addChild(pl);
      this.pageButton(layer, 963, 656, 170, 'Page Up', this.bookPage > 0,
        function () { if (self.bookPage > 0) { self.bookPage--; self.buildBooks(); } });
      this.pageButton(layer, 1159, 656, 170, 'Page Down', this.bookPage < pages - 1,
        function () { if (self.bookPage < pages - 1) { self.bookPage++; self.buildBooks(); } });
    }
  }

  /* One book that looks like a book: a cover in the book's own
     colour, a darker spine strip down its left edge, a thin gold
     border, and its title and author in gold on the front. */
  drawBookCover(layer, book, cx, cy, bw, bh) {
    const self = this;
    const cover = coverNum(book);
    const c = new PIXI.Container();
    c.position.set(cx, cy);
    c.isBookCover = true;
    c.bookId = book.id;
    const g = new PIXI.Graphics();
    /* spine (the darker full cover behind), then the front panel */
    g.beginFill(shadeNum(cover, 0.55)); roundRect(g, -bw / 2, -bh / 2, bw, bh, 7); g.endFill();
    g.beginFill(cover); roundRect(g, -bw / 2 + 16, -bh / 2, bw - 16, bh, 7); g.endFill();
    /* square off the front panel's left edge against the spine */
    g.beginFill(cover); g.drawRect(-bw / 2 + 16, -bh / 2, 8, bh); g.endFill();
    g.lineStyle(2, GOLD, 1); g.beginFill(cover, 0);
    roundRect(g, -bw / 2, -bh / 2, bw, bh, 7); g.endFill();
    c.addChild(g);

    const frontW = bw - 16;
    /* v1.5.0: a few of the new catalog's titles are long
       enough to wrap past four lines at the cover's 19px —
       two of them past the five-line cap, which would have
       cut their titles off, and five lines would run into
       the rule below. Those covers (only those) step their
       title down — 15px, then 13px — until it fits four
       lines. Every cover that fit at 19px, including all
       eighteen of the original books, is drawn exactly as
       before. */
    let titleSize = 19;
    let titleLines = wrapTextLines(String(book.title).toUpperCase(), titleSize, frontW - 34);
    if (titleLines.length > 4) {
      titleSize = 15;
      titleLines = wrapTextLines(String(book.title).toUpperCase(), titleSize, frontW - 34);
    }
    if (titleLines.length > 4) {
      titleSize = 13;
      titleLines = wrapTextLines(String(book.title).toUpperCase(), titleSize, frontW - 34);
    }
    titleLines = titleLines.slice(0, 5);
    const t = makeText(titleLines.join('\n'), titleSize, GOLD, { lineHeight: Math.round(titleSize * 1.26) });
    t.position.set(8, -44);
    c.addChild(t);
    const aLines = wrapTextLines(book.author || '', 14, frontW - 34).slice(0, 3);
    const a = makeText(aLines.join('\n'), 14, GOLD, { font: FONT_BODY, weight: 'normal', lineHeight: 18 });
    a.position.set(8, 34 + (titleLines.length - 1) * 8);
    c.addChild(a);
    /* a small gold rule with a diamond between title and author */
    const rule = new PIXI.Graphics();
    rule.beginFill(GOLD); rule.drawRect(-32, 6, 80, 2); rule.endFill();
    rule.beginFill(GOLD); rule.drawRect(4, 2, 8, 8); rule.endFill();
    rule.position.set(8, 0);
    c.addChild(rule);

    c.interactive = true; c.buttonMode = true;
    c.hitArea = new PIXI.Rectangle(-bw / 2, -bh / 2, bw, bh);
    c.on('pointertap', function () { self.openBook(book); });
    layer.addChild(c);

    if (book.user) {
      /* an added book can be deleted: a small red disc on its
         cover's top-right corner */
      const del = new PIXI.Container();
      del.position.set(cx + bw / 2 - 6, cy - bh / 2 + 6);
      const dg = new PIXI.Graphics();
      dg.lineStyle(2, WHITE, 1); dg.beginFill(QUIT_RED); dg.drawCircle(0, 0, 15); dg.endFill();
      del.addChild(dg);
      const dx = makeText('✕', 17, WHITE);
      del.addChild(dx);
      del.interactive = true; del.buttonMode = true;
      del.hitArea = new PIXI.Rectangle(-17, -17, 34, 34);
      del.on('pointertap', function () { self.deleteBook(book.id); });
      layer.addChild(del);
    }
    return c;
  }

  deleteBook(id) {
    this.store.userBooks = this.store.userBooks.filter(function (u) { return u.id !== id; });
    if (this.store.lastPos && this.store.lastPos.book === id) this.store.lastPos = null;
    if (this.store.progress) delete this.store.progress[id];
    this.saveStore();
    this.buildBooks();
  }

  /* ---------- the chapter cards ---------- */
  openBook(book) {
    this.currentBook = book;
    this.chapterPage = 0;
    this.buildChapters();
    this.showLayer('chapters');
  }

  buildChapters() {
    const self = this;
    const p = this.pal();
    const layer = this.chaptersLayer;
    clearLayer(layer);
    const book = this.currentBook;
    if (!book) { this.buildBooks(); this.showLayer('books'); return; }

    /* Quit, top-left — exits the skill. v1.4.3: Quit takes
       the spot Home had here through v1.4.2 (221x81: top
       edge y=14.5), keeping its red, its label and its
       behaviour — only the place and size are Home's old
       ones. v1.4.4: Quit is centred on x=147, exactly
       Home's centre below, so the two left edges line up
       (x=36.5); size, top, red, label and behaviour
       unchanged, and Home does not move. */
    this.button(layer, 147, 55, 221, 81, 'Quit', { fill: QUIT_RED, color: WHITE, size: 28 },
      function () { self.quitSkill(); });
    const t = makeText(book.title, 42, p.head, { wrap: 900 });
    t.position.set(640, 52);
    layer.addChild(t);
    const rule = new PIXI.Graphics();
    rule.beginFill(p.rule); rule.drawRect(24, 102, 1232, 3); rule.endFill();
    layer.addChild(rule);

    const chapters = book.chapters;
    const pages = pageCount(chapters.length, CHAPTERS_PER_PAGE);
    this.chapterPage = clampPage(this.chapterPage, pages);
    const start = this.chapterPage * CHAPTERS_PER_PAGE;
    const here = Math.min(CHAPTERS_PER_PAGE, chapters.length - start);
    const CW = 386, CH = 222, GX = 36, GY = 124, GAP = 27, RGAP = 22;
    for (let i = 0; i < here; i++) {
      const idx = start + i;
      const col = i % 3, row = Math.floor(i / 3);
      const cx = GX + CW / 2 + col * (CW + GAP);
      const cy = GY + CH / 2 + row * (CH + RGAP);
      const c = new PIXI.Container();
      c.position.set(cx, cy);
      c.isChapterCard = true;
      const g = new PIXI.Graphics();
      g.lineStyle(2, p.cardEdge, 1); g.beginFill(p.card);
      roundRect(g, -CW / 2, -CH / 2, CW, CH, 18); g.endFill();
      c.addChild(g);
      const lines = wrapTextLines(chapters[idx].title, 29, CW - 50).slice(0, 4);
      const ct = makeText(lines.join('\n'), 29, p.ink, { lineHeight: 37 });
      c.addChild(ct);
      c.interactive = true; c.buttonMode = true;
      c.hitArea = new PIXI.Rectangle(-CW / 2, -CH / 2, CW, CH);
      (function (n) {
        c.on('pointertap', function () { self.playChapter(n); });
      })(idx);
      layer.addChild(c);
    }

    /* bottom row (97px tall in v1.3.0): Home — down here
       since v1.4.3, at the size and place Quit had (221x97,
       centred on x=147, y=648), keeping its purple, its
       '‹ Home' label and its back-to-the-shelves behaviour —
       the LibriVox credit centred on the page, Page Up /
       Page Down */
    this.button(layer, 147, 648, 221, 97, '‹ Home', { fill: p.btnFill, color: p.btnColor, size: 27 },
      function () { self.buildBooks(); self.showLayer('books'); });
    const credit1 = makeText('A LibriVox recording,', 20, p.credit, { font: FONT_BODY, weight: 'normal' });
    credit1.position.set(640, 632);
    layer.addChild(credit1);
    const credit2 = makeText('Read by ' + (book.reader || 'LibriVox volunteers'), 20, p.credit,
      { font: FONT_BODY, weight: 'normal' });
    credit2.position.set(640, 656);
    layer.addChild(credit2);
    this.pageButton(layer, 879, 648, 258, 'Page Up', this.chapterPage > 0,
      function () { if (self.chapterPage > 0) { self.chapterPage--; self.buildChapters(); } });
    this.pageButton(layer, 1138, 648, 215, 'Page Down', this.chapterPage < pages - 1,
      function () { if (self.chapterPage < pages - 1) { self.chapterPage++; self.buildChapters(); } });
  }

  /* ---------- add a book (OGG links only) ---------- */
  buildAdd() {
    const self = this;
    const p = this.pal();
    const layer = this.addLayer;
    clearLayer(layer);
    this.heading(layer, 'Add a Book', 'Give it a title and the link (URL) of an OGG file — only OGG books play, so the link must end in .ogg');

    const field = function (cy, label, value, placeholder, target) {
      const lab = makeText(label, 26, p.head);
      lab.position.set(160, cy);
      layer.addChild(lab);
      const box = new PIXI.Graphics();
      box.lineStyle(2, p.cardEdge, 1); box.beginFill(p.fieldFill);
      roundRect(box, 300, cy - 34, 840, 68, 12); box.endFill();
      layer.addChild(box);
      const shown = value || placeholder;
      const t = makeText(shown, 24, value ? p.ink : p.dim, { font: FONT_BODY, weight: 'normal' });
      /* long URLs show their tail — the end is the part that identifies the file */
      let disp = shown;
      if (disp.length > 52) disp = '…' + disp.slice(disp.length - 51);
      t.text = disp;
      t.position.set(720, cy);
      layer.addChild(t);
      const hit = new PIXI.Container();
      hit.position.set(720, cy);
      hit.interactive = true; hit.buttonMode = true;
      hit.hitArea = new PIXI.Rectangle(-420, -34, 840, 68);
      hit.on('pointertap', function () { self.openKeyboard(target); });
      layer.addChild(hit);
    };

    field(230, 'Title', this.formTitle, 'Tap to type the title', 'title');
    field(350, 'OGG link', this.formUrl, 'Tap to type the OGG link (URL)', 'url');

    if (this.formError) {
      const e = makeText(this.formError, 26, BAD, { wrap: 1000 });
      e.position.set(640, 440);
      layer.addChild(e);
    }

    this.button(layer, 500, 540, 260, 97, 'Save Book', { fill: GOLD, color: INK, size: 30 },
      function () { self.saveBook(); });
    this.button(layer, 820, 540, 260, 97, 'Cancel', { fill: WHITE, edge: PURPLE, color: PURPLE_DEEP, size: 30 },
      function () { self.buildBooks(); self.showLayer('books'); });
  }

  saveBook() {
    const title = (this.formTitle || '').trim();
    let url = (this.formUrl || '').trim();
    /* v1.3.0: the player never has to type the scheme — a link
       typed without one gets https:// prepended. A link that
       brings its own scheme keeps it (and the check below still
       refuses anything that is not http/https). */
    if (url && !/^[a-z][a-z0-9+.-]*:/i.test(url)) {
      url = url.indexOf('//') === 0 ? 'https:' + url : 'https://' + url;
    }
    if (!title) { this.formError = 'The book needs a title — tap the Title box and type one.'; this.buildAdd(); return; }
    if (!/^https?:\/\//i.test(url) || !/\.ogg$/i.test(url)) {
      this.formError = 'That link will not play — only OGG books play, so the link must end in .ogg';
      this.buildAdd();
      return;
    }
    this.store.userBooks.push({ id: 'user-' + Date.now(), title: title, url: url });
    this.saveStore();
    this.formTitle = '';
    this.formUrl = '';
    this.formError = '';
    this.bookPage = 0;
    this.buildBooks();
    this.showLayer('books');
  }

  /* ---------- the player ---------- */
  /* resumePos (v1.5.0) is where a resumed book picks up
     inside the chapter — from its own saved progress. */
  playChapter(idx, resumePos) {
    if (!this.currentBook || !this.currentBook.chapters[idx]) return;
    this.currentChapter = idx;
    this.pendingSeek = (typeof resumePos === 'number' && resumePos > 0) ? resumePos : 0;
    this.savePosition(this.pendingSeek);
    this.buildPlayer();
    this.showLayer('player');
    this.startAudio();
  }

  buildPlayer() {
    const self = this;
    const p = this.pal();
    const layer = this.playerLayer;
    clearLayer(layer);
    const book = this.currentBook;
    const ch = book.chapters[this.currentChapter];

    /* the book title: 38px bold gold in both themes — still
       smaller than the 46px chapter title */
    const bt = makeText(book.title, 38, GOLD, { wrap: 1100 });
    bt.position.set(640, 58);
    layer.addChild(bt);

    const lines = wrapTextLines(ch.title, 46, 1120).slice(0, 2);
    this.chapterTitleText = makeText(lines.join('\n'), 46, p.head, { lineHeight: 54 });
    this.chapterTitleText.position.set(640, 128);
    layer.addChild(this.chapterTitleText);

    const rule = new PIXI.Graphics();
    rule.beginFill(GOLD); rule.drawRect(560, 170, 160, 5); rule.endFill();
    layer.addChild(rule);

    /* THE STATUS CARD (v1.3.0): peach in the light theme, the
       charcoal panel in the dark, holding exactly three things —
       the STATUS label, the state line and the chapter-position
       line. The old debug detail line that sat under the status
       is gone. v1.5.0: the state line shows ONLY "Playing" or
       "Paused" — never loading, buffering, network, stalled or
       error text (Miraenda saw "stalled / network stopped
       delivering data" on the Space while the book played on,
       and ordered the line down to the two states that matter). */
    const card = new PIXI.Graphics();
    card.isStatusCard = true;
    if (p.statusEdge) card.lineStyle(2, p.statusEdge, 1);
    card.beginFill(p.statusFill);
    roundRect(card, 92, 207, 1096, 184, 18);
    card.endFill();
    layer.addChild(card);
    const stLab = makeText('STATUS', 20, p.statusLabel, { font: FONT_BODY });
    stLab.position.set(640, 248);
    layer.addChild(stLab);
    this.statusText = makeText('—', 40, p.ink, { wrap: 1000, lineHeight: 46 });
    this.statusText.position.set(640, 301);
    layer.addChild(this.statusText);
    this.detailText = null; /* no debug detail line any more */
    this.posText = makeText('', 26, p.head, { font: FONT_BODY });
    this.posText.position.set(640, 355);
    layer.addChild(this.posText);

    /* Quit, top-left (v1.4.3) — the size of the Back button
       (231x97), its left edge on the status card's left
       margin (x=92, centred on x=207.5) — the same left
       line as Home below it. Red, like every Quit — red is
       only for Quit. It leaves by the skill's usual exit
       path (quitSkill -> exit -> close), which stops
       the audio. v1.4.4: Quit moves DOWN — at y=14.5 it
       sat up too high; its top edge now sits at the book
       title's top margin (the 38px title centred on y=58
       draws 45px tall, its top at y=35.5), so Quit tops
       at y=36, centred on y=84.5 — no higher than the
       "Crime and Punishment" text. Its bottom (y=133)
       still clears the status card (top y=207) by 74px,
       and the centred chapter title does not reach its
       column. */
    this.button(layer, 207.5, 84.5, 231, 97, 'Quit', { fill: QUIT_RED, color: WHITE, size: 28 },
      function () { self.quitSkill(); });

    /* controls — all 97px tall (v1.3.0). Prev and Next
       wear the nav colours: white in the dark theme,
       exactly as they were (v1.4.3), and in the light
       theme a lighter purple — PURPLE_MID was not light
       enough, so v1.4.4 gives them PURPLE_LIGHT (#C097D3,
       the Holiday Eyes menu-button purple) with dark ink
       text, the way her other light-purple buttons carry
       dark text. v1.4.4 also draws the three together as
       one controls group: Prev and Next move IN toward
       Pause (centred on x=290 and x=990, an even 74px
       gap either side of Pause) and the whole row moves
       UP toward the status card (centred on y=488 —
       48.5px below the card, 58px above the bottom row,
       so the row sits closer to the box than to
       Home/Back). */
    const navFill = this.theme === 'dark' ? p.btnFill : PURPLE_LIGHT;
    const navColor = this.theme === 'dark' ? p.btnColor : INK;
    this.button(layer, 290, 488, 231, 97, '⏮ Prev', { fill: navFill, color: navColor, size: 28 },
      function () { self.prevChapter(); });
    const pp = this.button(layer, 640, 488, 321, 97, '', { fill: GOLD, color: INK, size: 32 },
      function () { self.togglePlay(); });
    this.playPauseText = pp.children[1];
    this.playPauseText.text = '❚❚ Pause';
    this.button(layer, 990, 488, 231, 97, 'Next ⏭', { fill: navFill, color: navColor, size: 28 },
      function () { self.nextChapter(false); });

    /* the ±10-second buttons (v1.5.0): two small squares
       under Pause, in the gap between the controls row and
       the bottom row, wearing the nav colours. "−" jumps
       10 seconds back within the chapter and "+" jumps
       10 seconds forward; seekBy clamps both to the
       chapter's ends. */
    this.button(layer, 585, 566, 56, 56, '−', { fill: navFill, color: navColor, size: 34 },
      function () { self.seekBy(-10); });
    this.button(layer, 695, 566, 56, 56, '+', { fill: navFill, color: navColor, size: 34 },
      function () { self.seekBy(10); });

    /* the bottom row (v1.4.3): Home at the left, Back at
       the right, aligned to the status card's margins
       (the card spans x=92 to x=1188). Home is Back-sized
       in the chapters Home purple; leaving the player for
       the shelves stops the audio, the way Back does.
       Back sits at the right and keeps its size, label
       and behaviour. Its colour (v1.4.4): Home's colour
       in the light theme (PURPLE, #6A1B9A) — PURPLE_DEEP
       was way darker than Home there; in the dark theme
       Back stays PURPLE_DEEP, which Miraenda says is
       fine. Red is only for Quit. */
    this.button(layer, 207.5, 643, 231, 97, '‹ Home', { fill: p.btnFill, color: p.btnColor, size: 27 },
      function () { self.buildBooks(); self.showLayer('books'); });
    this.button(layer, 1072.5, 643, 231, 97, 'Back',
      { fill: this.theme === 'dark' ? PURPLE_DEEP : p.btnFill, color: CREAM, size: 28 },
      function () { self.buildChapters(); self.showLayer('chapters'); });

    if (this.statusTimer) { clearInterval(this.statusTimer); this.statusTimer = null; }
    this.statusTimer = setInterval(function () { self.refreshPlayerReadout(); }, 500);
  }

  /* ---------- the audio element ---------- */
  ensureAudio() {
    if (this.audio) return true;
    if (typeof Audio === 'undefined') {
      this.setStatus('Paused', '');
      return false;
    }
    const self = this;
    const a = new Audio();
    a.preload = 'auto';
    /* v1.5.0: the loadstart / waiting / stalled listeners are
       gone — the STATUS line no longer reports the network at
       all, only "Playing" or "Paused" (see buildPlayer). */
    a.addEventListener('suspend', function () { self.refreshDetail(); });
    a.addEventListener('canplay', function () {
      self.refreshDetail();
      /* a resumed book's saved position lands here, once the
         element can actually take a seek (v1.5.0) */
      if (self.pendingSeek > 0) {
        try { a.currentTime = self.pendingSeek; } catch (e) {}
        self.pendingSeek = 0;
      }
    });
    a.addEventListener('playing', function () {
      self.playing = true;
      self.setStatus('Playing', self.netDetail());
      self.refreshPlayPause();
    });
    a.addEventListener('pause', function () {
      self.playing = false;
      if (!a.ended) self.setStatus('Paused', self.netDetail());
      /* keep the book's place current (v1.5.0) */
      if (isFinite(a.currentTime)) self.savePosition(a.currentTime);
      self.refreshPlayPause();
    });
    a.addEventListener('ended', function () {
      self.playing = false;
      self.refreshPlayPause();
      self.nextChapter(true);
    });
    a.addEventListener('error', function () { self.onAudioError(); });
    a.addEventListener('timeupdate', function () { self.refreshPlayerReadout(); });
    this.audio = a;
    return true;
  }

  netDetail() {
    const a = this.audio;
    if (!a) return '';
    let d = 'network: ' + (NET_STATES[a.networkState] || a.networkState) +
      ' · ready: ' + (READY_STATES[a.readyState] || a.readyState);
    try {
      if (a.buffered && a.buffered.length) d += ' · buffered to ' + fmtTime(a.buffered.end(a.buffered.length - 1));
    } catch (e) {}
    return d;
  }

  onAudioError() {
    const a = this.audio;
    if (!a || !this.audioSources) return; /* teardown noise, not a load failure */
    let msg = 'Error';
    if (a.error) {
      msg = 'Error ' + a.error.code + ' — ' + (ERR_NAMES[a.error.code] || 'unknown error');
      if (a.error.message) msg += ': ' + a.error.message;
    }
    this.handleLoadFailure(this.playAttempt, msg);
  }

  /* A chapter load failed — either the element's error event or
     a NotSupportedError play() rejection (the two arrive together
     for the same failure, so only the first one counts). For a
     prefilled chapter, retry automatically: up to 2 more loads,
     ~2 seconds apart, each with a cache-busting query added.
     Only when every attempt has failed does the player give up.
     Books the player added keep the old behaviour: one attempt.
     There is still no format fallback — a retry loads the same
     Ogg Vorbis file again, never anything else.
     v1.5.0: all of this is SILENT — STATUS shows only "Playing"
     or "Paused", so a failed load just reads "Paused"; the
     retry machinery itself is unchanged. */
  handleLoadFailure(seq, msg) {
    if (this.closed || !this.audioSources) return;
    if (seq !== undefined && seq !== this.playAttempt) return; /* stale: a newer load owns the player */
    if (this.failureSeq === this.playAttempt) return; /* this load's failure already handled */
    this.failureSeq = this.playAttempt;
    const retryable = !!(this.currentBook && !this.currentBook.user);
    if (retryable && this.retryCount < 2) {
      this.retryCount++;
      const self = this;
      const atSeq = this.playAttempt;
      this.playing = false;
      this.refreshPlayPause();
      this.later(function () {
        if (self.closed || !self.audio || !self.audioSources) return;
        if (self.playAttempt !== atSeq) return; /* something newer started */
        self.loadCurrentSource();
      }, this.retryDelayMs);
      return;
    }
    this.playing = false;
    this.setStatus('Paused', this.netDetail());
    this.refreshPlayPause();
  }

  setStatus(s, d) {
    if (this.statusText) this.statusText.text = s;
    if (this.detailText && d !== undefined) this.detailText.text = d;
  }
  refreshDetail() { if (this.detailText) this.detailText.text = this.netDetail(); }
  refreshPlayPause() { if (this.playPauseText) this.playPauseText.text = this.playing ? '❚❚ Pause' : '▶ Play'; }

  refreshPlayerReadout() {
    if (this.closed || this.screen !== 'player') return;
    const a = this.audio;
    if (this.posText && this.currentBook) {
      let s = 'Chapter ' + (this.currentChapter + 1) + ' of ' + this.currentBook.chapters.length;
      if (a) s += '   ·   ' + fmtTime(a.currentTime) + ' / ' + fmtTime(a.duration);
      this.posText.text = s;
    }
    /* keep the playing book's saved place fresh — a save
       every few seconds while it plays (v1.5.0) */
    if (a && this.playing && isFinite(a.currentTime)) {
      const nowMs = Date.now();
      if (nowMs - this.lastProgressSave > 4000) {
        this.lastProgressSave = nowMs;
        this.savePosition(a.currentTime);
      }
    }
    this.refreshDetail();
  }

  startAudio() {
    if (!this.ensureAudio()) { this.refreshPlayPause(); return; }
    const ch = this.currentBook.chapters[this.currentChapter];
    /* One source only, no format fallback: for the prefilled
       books that is the chapter's Ogg Vorbis file (their catalog
       URL IS the OGG, addressed directly on its storage node);
       books the player added carry a single link and are played
       exactly as given. The format is read off the link's
       extension for the source bookkeeping. A fresh chapter
       also gets a fresh retry budget. */
    const fmt = /\.ogg(\?|#|$)/i.test(ch.url) ? 'OGG' : 'MP3';
    this.audioSources = [{ url: ch.url, fmt: fmt }];
    this.audioSourceIdx = 0;
    this.retryCount = 0;
    this.loadCurrentSource();
  }

  loadCurrentSource() {
    const a = this.audio;
    if (!a || !this.audioSources) return;
    const src = this.audioSources[this.audioSourceIdx];
    this.currentFormat = src.fmt;
    this.playAttempt++;
    this.setStatus('Paused', '');
    try { a.pause(); } catch (e) {}
    /* Retries carry a cache-busting query, so a retry can never
       be served the cached copy of a failed load. */
    a.src = this.retryCount > 0 ? src.url + '?retry=' + this.retryCount : src.url;
    try { a.load(); } catch (e) {}
    this.tryPlay(this.playAttempt);
  }

  tryPlay(attempt) {
    const a = this.audio;
    if (!a) return;
    const self = this;
    try {
      const p = a.play();
      if (p && typeof p.catch === 'function') {
        p.catch(function (err) {
          /* A rejection from a chapter we have already moved past
             is stale — ignore it. */
          if (attempt !== undefined && attempt !== self.playAttempt) return;
          const msg = 'Error: play() was rejected — ' + (err && (err.name + ': ' + err.message) || err);
          if (err && err.name === 'NotSupportedError') {
            /* The "no supported source" rejection: for a
               prefilled chapter this goes through the same
               automatic retry as an element error. */
            self.handleLoadFailure(attempt, msg);
          } else if (self.failureSeq !== self.playAttempt) {
            /* Any other rejection leaves the player Paused
               (v1.5.0: no error text on the STATUS line) —
               unless this load's failure was already handled
               (e.g. the error event got there first and a
               retry is pending). */
            self.playing = false;
            self.setStatus('Paused', self.netDetail());
            self.refreshPlayPause();
          }
        });
      }
    } catch (e) {
      this.playing = false;
      this.setStatus('Paused', this.netDetail());
      this.refreshPlayPause();
    }
  }

  togglePlay() {
    if (!this.ensureAudio()) return;
    const a = this.audio;
    if (this.playing) { try { a.pause(); } catch (e) {} }
    else this.tryPlay(this.playAttempt);
  }

  /* Jump within the chapter (v1.5.0): the player's − and +
     buttons move 10 seconds back or forward, clamped to
     the chapter's ends, and the new place is saved. */
  seekBy(seconds) {
    const a = this.audio;
    if (!a) return;
    const dur = isFinite(a.duration) ? a.duration : 0;
    let t = (a.currentTime || 0) + seconds;
    if (t < 0) t = 0;
    if (dur > 0 && t > dur) t = dur;
    try { a.currentTime = t; } catch (e) {}
    this.savePosition(t);
    this.refreshPlayerReadout();
  }

  nextChapter(auto) {
    if (!this.currentBook) return;
    if (this.currentChapter + 1 < this.currentBook.chapters.length) {
      this.playChapter(this.currentChapter + 1);
    } else if (auto) {
      /* the book is finished: it drops off Currently
         Reading (v1.5.0), and the player reads Paused */
      this.clearProgress(this.currentBook.id);
      this.setStatus('Paused', this.netDetail());
    }
  }
  prevChapter() {
    if (this.currentChapter > 0) this.playChapter(this.currentChapter - 1);
    else this.startAudio(); /* at the first chapter, Prev restarts it */
  }

  /* Stop playback; with release, also drop the element entirely so
     nothing is held (used when leaving the player and in close()). */
  stopAudio(release) {
    const a = this.audio;
    if (a) {
      /* keep the book's place before the element goes
         (v1.5.0) */
      if (this.currentBook && isFinite(a.currentTime)) this.savePosition(a.currentTime);
      try { a.pause(); } catch (e) {}
      if (release) {
        try { a.removeAttribute('src'); } catch (e) {}
        try { a.load(); } catch (e) {}
        this.audio = null;
      }
    }
    this.playing = false;
    this.audioSources = null;
    this.audioSourceIdx = 0;
    this.currentFormat = null;
    if (this.statusTimer) { clearInterval(this.statusTimer); this.statusTimer = null; }
  }

  /* ---------- on-screen keyboard (skill-drawn, as in Petal Power;
       BEam's shared keyboard has no published skill API) ---------- */
  openKeyboard(target) {
    this.kbTarget = target;
    this.kbText = target === 'title' ? (this.formTitle || '')
      : target === 'search' ? this.searchQuery : (this.formUrl || '');
    this.kbShift = target === 'title' || target === 'search'; /* titles start capitalised; links are lower-case */
    this.buildKeyboard();
    this.showLayer('kb');
  }

  buildKeyboard() {
    const self = this;
    const layer = this.kbLayer;
    clearLayer(layer);
    this.kbKeys = [];
    const isUrl = this.kbTarget === 'url';

    const shade = new PIXI.Graphics();
    shade.beginFill(this.theme === 'dark' ? BLACK : PURPLE_DEEP); shade.drawRect(0, 0, W, H); shade.endFill();
    shade.beginFill(PURPLE, 0.5); shade.drawCircle(110, 30, 300); shade.endFill();
    layer.addChild(shade);

    const prompt = makeText(isUrl ? 'The OGG link (URL)'
      : this.kbTarget === 'search' ? 'Search by title' : 'The book title', 36, LILAC);
    prompt.position.set(640, 52);
    layer.addChild(prompt);

    const dispBox = new PIXI.Graphics();
    dispBox.lineStyle(2, GOLD, 1); dispBox.beginFill(CREAM);
    roundRect(dispBox, 90, 84, 1100, 74, 14); dispBox.endFill();
    layer.addChild(dispBox);
    this.kbDisplay = makeText('', 32, INK);
    this.kbDisplay.position.set(640, 121);
    layer.addChild(this.kbDisplay);

    const key = function (cx, cy, w, label, fn, opts) {
      opts = opts || {};
      self.kbKeys.push({ label: label, cx: cx, cy: cy, w: w, h: 72 });
      const c = new PIXI.Container();
      c.position.set(cx, cy);
      const g = new PIXI.Graphics();
      if (opts.edge) g.lineStyle(2, opts.edge, 1);
      g.beginFill(opts.fill === undefined ? PURPLE : opts.fill);
      roundRect(g, -w / 2, -36, w, 72, 14); g.endFill();
      c.addChild(g);
      const t = makeText(label, opts.size || 32, opts.color === undefined ? CREAM : opts.color);
      c.addChild(t);
      c.interactive = true; c.buttonMode = true;
      c.hitArea = new PIXI.Rectangle(-w / 2, -36, w, 72);
      c.on('pointerdown', function () { c.scale.set(0.94, 0.94); });
      c.on('pointerup', function () { c.scale.set(1, 1); });
      c.on('pointerupoutside', function () { c.scale.set(1, 1); });
      c.on('pointertap', function () { fn(); });
      layer.addChild(c);
      return c;
    };

    const charKey = function (cx, cy, w, ch) {
      const label = (self.kbShift && /[a-z]/.test(ch)) ? ch.toUpperCase() : ch;
      key(cx, cy, w, label, function () { self.kbType(ch); });
    };

    const rows = ['qwertyuiop', 'asdfghjkl', 'zxcvbnm'];
    const rowY = [208, 296, 384];
    rows.forEach(function (rowStr, r) {
      const chars = rowStr.split('');
      if (r === 2) {
        key(150, rowY[2], 150, self.kbShift ? 'SHIFT' : 'Shift', function () { self.kbToggleShift(); },
          { fill: self.kbShift ? GOLD : PURPLE_MID, color: self.kbShift ? INK : CREAM, size: 26 });
        chars.forEach(function (ch, i) { charKey(287 + i * 114, rowY[2], 104, ch); });
        key(1119, rowY[2], 172, 'Del', function () { self.kbBack(); }, { fill: PURPLE_MID, size: 26 });
      } else {
        const totalW = chars.length * 104 + (chars.length - 1) * 10;
        const x0 = (W - totalW) / 2;
        chars.forEach(function (ch, i) { charKey(x0 + 52 + i * 114, rowY[r], 104, ch); });
      }
    });

    /* digits row */
    '1234567890'.split('').forEach(function (ch, i) { charKey(122 + i * 114, 472, 104, ch); });

    if (isUrl) {
      /* link row: the pieces URLs are made of, one tap each */
      key(190, 560, 240, 'https://', function () { self.kbType('https://'); }, { size: 28 });
      key(380, 560, 100, '.', function () { self.kbType('.'); });
      key(478, 560, 84, '/', function () { self.kbType('/'); });
      key(568, 560, 84, ':', function () { self.kbType(':'); });
      key(658, 560, 84, '-', function () { self.kbType('-'); });
      key(748, 560, 84, '_', function () { self.kbType('_'); });
      key(872, 560, 150, '.ogg', function () { self.kbType('.ogg'); }, { size: 28 });
      key(1010, 560, 110, '.com', function () { self.kbType('.com'); }, { size: 26 });
    } else {
      key(267, 560, 84, '-', function () { self.kbType('-'); });
      key(420, 560, 84, '\u2019', function () { self.kbType('\u2019'); }, { size: 30 });
      key(700, 560, 430, '', function () { self.kbType(' '); });
    }
    key(430, 648, 500, 'Done', function () { self.kbDone(); }, { fill: GOLD, color: INK, size: 30 });
    key(1010, 648, 340, 'Cancel', function () { self.kbCancel(); }, { fill: WHITE, color: PURPLE_DEEP, size: 30 });

    this.refreshKbDisplay();
  }

  refreshKbDisplay() {
    if (!this.kbDisplay) return;
    let t = this.kbText;
    const max = this.kbTarget === 'url' ? 44 : 34;
    if (t.length > max) t = '…' + t.slice(t.length - (max - 1));
    this.kbDisplay.text = t + '|';
  }

  kbType(ch) {
    let c = ch;
    if (this.kbShift && /^[a-z]$/.test(c)) c = c.toUpperCase();
    const limit = this.kbTarget === 'url' ? 400 : 60;
    if (this.kbText.length + c.length > limit && c.length === 1) return;
    this.kbText += c;
    if (this.kbShift && /^[a-z]$/.test(ch)) { this.kbShift = false; this.buildKeyboard(); return; }
    this.refreshKbDisplay();
  }
  kbBack() {
    this.kbText = this.kbText.slice(0, -1);
    this.refreshKbDisplay();
  }
  kbToggleShift() {
    this.kbShift = !this.kbShift;
    this.buildKeyboard();
  }
  kbDone() {
    if (this.kbTarget === 'search') {
      this.searchQuery = this.kbText.trim();
      this.bookPage = 0;
      this.buildBooks();
      this.showLayer('books');
      return;
    }
    if (this.kbTarget === 'url') this.formUrl = this.kbText.trim();
    else this.formTitle = this.kbText.trim();
    this.buildAdd();
    this.showLayer('add');
  }
  kbCancel() {
    if (this.kbTarget === 'search') {
      this.buildBooks();
      this.showLayer('books');
      return;
    }
    this.buildAdd();
    this.showLayer('add');
  }
}

module.exports = ListeningLibrary;

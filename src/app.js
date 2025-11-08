import {
  fetchNotes,
  createNote,
  deleteNote as deleteNoteAPI,
  archiveNote,
  unarchiveNote,
  fetchArchivedNotes,
  getNotes,
  getArchivedNotes,
} from './utils/api.js';

function showLoading(show = true) {
  const loader = document.getElementById('loadingIndicator');
  loader.style.display = show ? 'flex' : 'none';
}

// --- App State and helpers ---
window.APP = (function () {
  let _loaded = false;
  let notes = [];
  let archivedNotes = [];

  async function loadNotes() {
    if (_loaded) return;
    _loaded = true;

    if (typeof getNotes === 'function') {
      showLoading(true);
      try {
        notes = await getNotes(); // ambil dari utils/api.js
        archivedNotes = await getArchivedNotes();
      } catch (err) {
        console.error('Gagal load notes dari API:', err);
        Swals.fire(
          'Error',
          'Gagal load notes dari API: ' + err.message,
          'error'
        );
      } finally {
        showLoading(false);
      }
    }

    _refresh(); // render UI
  }

  async function _refresh() {
    showLoading(true);
    showLoading(false);

    const list = document.querySelector('note-list');
    if (list) list._render();

    const archiveList = document.getElementById('archiveList');
    if (archiveList) archiveList._render(archivedNotes);

    document.getElementById('totalCount').textContent = notes.length + archivedNotes.length;
    document.getElementById('recentCount').textContent = countRecent();
  }

  function countRecent() {
    const cutoff = Date.now() - 1000 * 60 * 60 * 24;
    return notes.filter((n) => new Date(n.createdAt).getTime() > cutoff).length;
  }

  async function addNote(note) {
    showLoading(true);
    const result = await createNote(note); // pakai import dari utils/api
    showLoading(false);
    if (result) {
      notes.push({
        ...result,
        color: note.color,
        label: note.label,
      });
      _refresh();
    }
  }

  function animateRemove(noteEl, callback) {
    gsap.to(noteEl, {
      duration: 0.3,
      opacity: 0,
      y: -20,
      ease: 'power1.in',
      onComplete: () => {
        noteEl.remove();
        if (callback) callback();
      },
    });
  }

  async function deleteNote(id) {
    showLoading(true);
    const success = await deleteNoteAPI(id);
    showLoading(false);
    if (success) {
      const el = document.querySelector(`note-card[data-id="${id}"]`);
      if (el) {
        animateRemove(el, () => {
          notes = notes.filter((n) => n.id !== id);
          _refresh();
        });
      } else {
        notes = notes.filter((n) => n.id !== id);
        _refresh();
      }
    }
  }

  function editNote(id) {
    const nd = notes.find((x) => x.id === id);
    if (!nd) return;
    const title = prompt('Edit judul', nd.title);
    if (title !== null) {
      nd.title = title;
      const body = prompt('Edit isi', nd.body);
      if (body !== null) {
        nd.body = body;
        _refresh();
      }
    }
  }

  function getAll(activeOnly) {
    let arr = notes
      .slice()
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    return arr;
  }

  return {
    getAll,
    addNote,
    deleteNote,
    editNote,
    _refresh,
    loadNotes,
    // baru
    archiveNote: async function (id, el) {
      showLoading(true);
      const success = await archiveNote(id); //
      showLoading(false);
      if (success) {
        notes = notes.filter((n) => n.id !== id);
        archivedNotes = await getArchivedNotes();
        if (el) {
          animateRemove(el, () => {
            notes = notes.filter((n) => n.id !== id);
            _refresh();
          });
        } else {
          notes = notes.filter((n) => n.id !== id);
        }
        _refresh();
      }
    },
    unarchiveNote: async function (id) {
      showLoading(true);
      const success = await unarchiveNote(id);
      showLoading(false);
      if (success) {
        archivedNotes =  await getArchivedNotes();
        notes = await getNotes();
        _refresh();
      }
    },
  };
})();

// --- App Bar component ---
class AppBar extends HTMLElement {
  constructor() {
    super();
    const tpl = document.getElementById('app-bar-template').content;
    this.attachShadow({ mode: 'open' }).appendChild(tpl.cloneNode(true));
  }
  connectedCallback() {
    this.shadowRoot.getElementById('appTitle').textContent =
      this.getAttribute('title') || 'Notes';
    this.shadowRoot.getElementById('appSub').textContent =
      this.getAttribute('subtitle') || '';
    this._tick();
  }
  _tick() {
    this.shadowRoot.getElementById('timeNow').textContent =
      new Date().toLocaleString();
    setTimeout(() => this._tick(), 60000);

    this.shadowRoot
      .querySelector('.archive')
      ?.addEventListener('click', () => this._emit('archive'));
  }
}
customElements.define('app-bar', AppBar);

// --- Note Form component ---
class NoteForm extends HTMLElement {
  constructor() {
    super();
    const tpl = document.getElementById('note-form-template').content;
    this.attachShadow({ mode: 'open' }).appendChild(tpl.cloneNode(true));
    this._onInput = this._onInput.bind(this);
  }
  connectedCallback() {
    this.form = this.shadowRoot.querySelector('form');
    this.titleInput = this.shadowRoot.getElementById('title');
    this.bodyInput = this.shadowRoot.getElementById('body');
    this.saveBtn = this.shadowRoot.getElementById('saveBtn');
    this.clearBtn = this.shadowRoot.getElementById('clearBtn');
    this.titleError = this.shadowRoot.getElementById('titleError');
    this.bodyError = this.shadowRoot.getElementById('bodyError');
    this.colorPicker = this.shadowRoot.getElementById('colorPicker');
    this.selectedColor = null;
    this.selectedLabel = null;

    this.colorPicker.querySelectorAll('.swatch').forEach((s) => {
      s.addEventListener('click', () => {
        this._selectSwatch(s);
      });
    });
    this._selectSwatch(this.colorPicker.querySelector('.swatch')); // default

    this.titleInput.addEventListener('input', this._onInput);
    this.bodyInput.addEventListener('input', this._onInput);
    this.form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (this._validate()) {
        this._submit();
      }
    });
    this.clearBtn.addEventListener('click', () => this._clear());
  }
  _selectSwatch(s) {
    this.colorPicker
      .querySelectorAll('.swatch')
      .forEach((x) => x.removeAttribute('selected'));
    s.setAttribute('selected', '');
    this.selectedColor = s.dataset.color;
    this.selectedLabel = s.nextElementSibling.textContent;
  }
  _onInput() {
    const tval = this.titleInput.value.trim();
    const bval = this.bodyInput.value.trim();
    if (tval.length < 3) {
      this.titleError.textContent = 'Judul minimal 3 karakter';
    } else {
      this.titleError.textContent = '';
    }
    if (bval.length < 8) {
      this.bodyError.textContent = 'Isi minimal 8 karakter';
    } else {
      this.bodyError.textContent = '';
    }
    this.saveBtn.disabled = !(tval.length >= 3 && bval.length >= 8);
  }
  _validate() {
    return (
      this.titleInput.value.trim().length >= 3 &&
      this.bodyInput.value.trim().length >= 8
    );
  }
  async _submit() {
    const note = {
      title: this.titleInput.value.trim(),
      body: this.bodyInput.value.trim(),
      color: this.selectedColor || '#7c3aed',
      label: this.selectedLabel || 'Normal',
    };
    await window.APP.addNote(note);
    this._clear();
  }

  _clear() {
    this.titleInput.value = '';
    this.bodyInput.value = '';
    this.saveBtn.disabled = true;
    this.titleError.textContent = '';
    this.bodyError.textContent = '';
  }
}
customElements.define('note-form', NoteForm);

// --- Note Card component ---
class NoteCard extends HTMLElement {
  constructor() {
    super();
    const tpl = document.getElementById('note-card-template').content;
    this.attachShadow({ mode: 'open' }).appendChild(tpl.cloneNode(true));
  }
  static get observedAttributes() {
    return ['color', 'title', 'body', 'date', 'label'];
  }
  attributeChangedCallback(name, oldVal, newVal) {
    if (name === 'color') {
      this.shadowRoot.getElementById('tag').style.background =
        newVal || 'var(--accent)';
    }
    if (name === 'title') {
      this.shadowRoot.getElementById('title').textContent = newVal;
    }
    if (name === 'body') {
      this.shadowRoot.getElementById('body').textContent = newVal;
    }
    if (name === 'date') {
      this.shadowRoot.getElementById('date').textContent = newVal;
    }
    if (name === 'label') {
      this.shadowRoot.getElementById('tag').textContent = newVal || 'Normal';
    }
  }
  connectedCallback() {
    this.shadowRoot
      .querySelector('.edit')
      .addEventListener('click', () => this._emit('edit'));
    this.shadowRoot
      .querySelector('.del')
      .addEventListener('click', () => this._emit('delete'));
    this.shadowRoot
      .querySelector('.archive')
      .addEventListener('click', () => this._emit('archive'));
  }
  _emit(e) {
    this.dispatchEvent(
      new CustomEvent(e, {
        bubbles: true,
        composed: true,
        detail: { id: this.getAttribute('data-id') },
      })
    );
  }
}
customElements.define('note-card', NoteCard);

// --- Note List host ---
class NoteList extends HTMLElement {
  constructor() {
    super();
    this.innerHTML = `<div class="notes-grid" id="grid"></div>`;
  }
  connectedCallback() {
    this.grid = this.querySelector('#grid');
    this._render();
    this.addEventListener('edit', (ev) => {
      window.APP.editNote(ev.detail.id);
    });
    this.addEventListener('delete', (ev) => {
      window.APP.deleteNote(ev.detail.id);
    });
    this.addEventListener('archive', (ev) => {
      window.APP.archiveNote(ev.detail.id);
    });
  }
  _render() {
    const items = window.APP.getAll(true);
    this.grid.innerHTML = '';
    if (!items.length) {
      this.grid.innerHTML =
        '<div class="empty">Tidak ada catatan. Tambahkan catatan pada kolom kiri.</div>';
      return;
    }
    items.forEach((n) => {
      const c = document.createElement('note-card');
      c.setAttribute('data-id', n.id);
      c.setAttribute('title', n.title);
      c.setAttribute('body', n.body);
      c.setAttribute('date', new Date(n.createdAt).toLocaleString());
      c.setAttribute('color', n.color ?? '#7c3aed');
      c.setAttribute('label', n.label ?? 'Normal');
      this.grid.appendChild(c);

      gsap.from(c, {
        duration: 0.4,  
        opacity: 0.4,
        y: 30,
        ease: 'power2.out',
      });
    });
  }
}
customElements.define('note-list', NoteList);

// ensure initial mount after DOM ready
window.addEventListener('DOMContentLoaded', () => {
  const appbar = document.querySelector('app-bar');
  appbar.setAttribute('title', 'Notes App');
  appbar.setAttribute('subtitle', 'Catatan - Web Components');
  document.querySelector('note-form').setAttribute('data-prefix', '[MY]');
  window.APP.loadNotes();
});

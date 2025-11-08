// --- Notes API Helper ---
const API_URL = 'https://notes-api.dicoding.dev/v2';

// GET all notes
// export async function fetchNotes() {
//   try {
//     const response = await fetch(`${API_URL}/notes`);
//     if (!response.ok) {
//       throw new Error('Gagal fetch data dari API');
//     }
//     const data = await response.json();
//     return data.data?.notes || [];
//   } catch (error) {
//     console.error('Error saat fetch notes:', error);
//     return [];
//   }
// }

export async function getNotes() {
  try {
    const res = await fetch(`${API_URL}/notes`);
    if (!res.ok) throw new Error('Gagal mengambil catatan');
    const data = await res.json();
    return data.data; // array catatan
  } catch (err) {
    console.error('Error saat fetch notes:', err);
    return [];
  }
}

// GET archived notes
export async function getArchivedNotes() {
  try {
    const res = await fetch(`${API_URL}/notes/archived`);
    if (!res.ok) throw new Error('Gagal mengambil arsip');
    const data = await res.json();
    return data.data; // array arsip
  } catch (err) {
    console.error('Error saat fetch arsip:', err);
    return [];
  }
}

// POST create new note
export async function createNote(note) {
  try {
    const res = await fetch(`${API_URL}/notes`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title: note.title, body: note.body }),
    });
    const data = await res.json();
    if (data.status === 'success') return data.data;
    else throw new Error(data.message);
  } catch (err) {
    Swal.fire({
      icon: 'error',
      title: 'Oops...',
      text: 'Gagal membuat catatan: ' + err.message,
    });
    return null;
  }
}

// DELETE note
export async function deleteNote(id) {
  try {
    const res = await fetch(`${API_URL}/notes/${id}`, { method: 'DELETE' });
    const data = await res.json();
    if (data.status === 'success') return true;
    else throw new Error(data.message);
  } catch (err) {
    Swal.fire({
      icon: 'error',
      title: 'Oops...',
      text: 'Gagal menghapus catatan: ' + err.message,
    });
    return null;
  }
}

// --- Archive Note ---
// POST archive note
export async function archiveNote(id) {
  try {
    const res = await fetch(`${API_URL}/notes/${id}/archive`, {
      method: 'POST',
    });
    const data = await res.json();
    if (data.status === 'success') return true;
    else throw new Error(data.message);
  } catch (err) {
    Swal.fire({
      icon: 'error',
      title: 'Oops...',
      text: 'Gagal mengarsipkan catatan: ' + err.message,
    });
    return null;
  }
}

// POST unarchive note
export async function unarchiveNote(id) {
  try {
    const res = await fetch(`${API_URL}/notes/${id}/unarchive`, {
      method: 'POST',
    });
    const data = await res.json();
    if (data.status === 'success') return true;
    else throw new Error(data.message);
  } catch (err) {
    Swal.fire({
      icon: 'error',
      title: 'Oops...',
      text: 'Gagal membatalkan arsip catatan: ' + err.message,
    });
    return null;
  }
}

// GET archived notes
export async function fetchArchivedNotes() {
  try {
    const res = await fetch(`${API_URL}/notes/archived`);
    if (!res.ok) throw new Error('Gagal fetch arsip');
    const data = await res.json();
    return data.data?.notes || [];
  } catch (err) {
    Swal.fire({
      icon: 'error',
      title: 'Oops...',
      text: 'Error saat fetch arsip: ' + err.message,
    });
    return null;
  }
}

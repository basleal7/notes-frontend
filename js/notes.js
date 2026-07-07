// js/notes.js
const API = "https://notes-auth-api-5kri.onrender.com"

let allNotes    = []
let activeFilter = "all"

// ── Load notes when page opens ────────────────────────
document.addEventListener("DOMContentLoaded", async () => {
    // check login
    const token = localStorage.getItem("token")
    if (!token) {
        window.location.href = "login.html"
        return
    }

    // load user info
    await loadUserInfo()

    // load notes
    await loadNotes()
})

// ── Load user info ────────────────────────────────────
async function loadUserInfo() {
    const token = localStorage.getItem("token")
    try {
        const response = await fetch(`${API}/users/me`, {
            headers: { "Authorization": `Bearer ${token}` }
        })
        const user = await response.json()

        // update header
        document.getElementById("user-name").textContent =
            `Hello, ${user.name}!`

        // update greeting
        const hour = new Date().getHours()
        let timeGreeting = "Good morning"
        if (hour >= 12 && hour < 17) timeGreeting = "Good afternoon"
        if (hour >= 17) timeGreeting = "Good evening"

        document.getElementById("greeting-text").textContent =
            `${timeGreeting}, ${user.name}! Ready to take notes?`

    } catch (error) {
        console.error("Could not load user info")
    }
}
// ── Load all notes ────────────────────────────────────
async function loadNotes() {
    const token = localStorage.getItem("token")
    try {
        const response = await fetch(`${API}/notes`, {
            headers: { "Authorization": `Bearer ${token}` }
        })
        const data = await response.json()
        allNotes = data.notes
        renderNotes(allNotes)
    } catch (error) {
        console.error("Could not load notes")
    }
}

// ── Render notes to the page ──────────────────────────
function renderNotes(notes) {
    const grid = document.getElementById("notes-grid")

    if (notes.length === 0) {
        grid.innerHTML = `
            <div class="empty-state" style="grid-column:1/-1">
                <div class="empty-icon">📝</div>
                <p>No notes yet. Create your first one!</p>
            </div>
        `
        return
    }

    grid.innerHTML = notes.map(note => `
        <div class="note-card ${note.pinned ? 'pinned' : ''}">
            ${note.pinned ? '<div class="note-pin">📌</div>' : ''}
            <span class="note-tag tag-${note.tag}">${note.tag}</span>
            <h3>${note.title}</h3>
            <p>${note.content}</p>
            <div class="note-actions">
                <button class="action-btn"
                    onclick="togglePin(${note.id}, ${note.pinned})">
                    ${note.pinned ? 'Unpin' : 'Pin'}
                </button>
                <button class="action-btn delete"
                    onclick="deleteNote(${note.id})">
                    Delete
                </button>
            </div>
        </div>
    `).join("")
}

// ── Filter notes ─────────────────────────────────────
function filter(tag, btn) {
    activeFilter = tag
    document.querySelectorAll(".filter-btn")
            .forEach(b => b.classList.remove("active"))
    btn.classList.add("active")

    const filtered = tag === "all"
        ? allNotes
        : allNotes.filter(n => n.tag === tag)

    renderNotes(filtered)
}

// ── Create note ───────────────────────────────────────
async function createNote() {
    const token   = localStorage.getItem("token")
    const title   = document.getElementById("note-title").value
    const content = document.getElementById("note-content").value
    const tag     = document.getElementById("note-tag").value

    if (!title || !content) {
        alert("Please fill in title and content")
        return
    }

    try {
        const response = await fetch(`${API}/notes`, {
            method: "POST",
            headers: {
                "Authorization": `Bearer ${token}`,
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ title, content, tag })
        })

        if (response.ok) {
            closeModal()
            document.getElementById("note-title").value = ""
            document.getElementById("note-content").value = ""
            await loadNotes()  // reload notes
        }
    } catch (error) {
        alert("Could not create note")
    }
}

// ── Delete note ───────────────────────────────────────
async function deleteNote(noteId) {
    if (!confirm("Delete this note?")) return

    const token = localStorage.getItem("token")
    try {
        await fetch(`${API}/notes/${noteId}`, {
            method: "DELETE",
            headers: { "Authorization": `Bearer ${token}` }
        })
        await loadNotes()  // reload notes
    } catch (error) {
        alert("Could not delete note")
    }
}

// ── Toggle pin ────────────────────────────────────────
async function togglePin(noteId, currentlyPinned) {
    const token = localStorage.getItem("token")
    try {
        await fetch(`${API}/notes/${noteId}`, {
            method: "PATCH",
            headers: {
                "Authorization": `Bearer ${token}`,
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ pinned: !currentlyPinned })
        })
        await loadNotes()
    } catch (error) {
        alert("Could not update note")
    }
}

// ── Modal ─────────────────────────────────────────────
function openModal() {
    document.getElementById("modal").classList.add("open")
}

function closeModal() {
    document.getElementById("modal").classList.remove("open")
}

// ── Logout ────────────────────────────────────────────
function logout() {
    localStorage.removeItem("token")
    window.location.href = "login.html"
}
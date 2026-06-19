// ── Variables ──────────────────────────────────────
// Python:  name = "Alice"
// JS:      let name = "Alice"

let name = "Alice"          // can change later
const API_URL = "https://notes-auth-api-5kri.onrender.com"
                            // const = never changes

// ── Functions ───────────────────────────────────────
// Python:  def greet(name):
// JS:      function greet(name) {

function greet(name) {
    return "Hello, " + name
}

// Arrow function — shorter way (you'll see this a lot)
const greet2 = (name) => {
    return "Hello, " + name
}

// Even shorter for one-liners
const greet3 = (name) => "Hello, " + name

// ── Arrays (like Python lists) ──────────────────────
let users = ["alice", "bob", "carol"]
console.log(users[0])          // "alice"
users.push("dave")             // like .append()
console.log(users.length)      // 4

// Loop
for (let user of users) {
    console.log(user)
}

// Map — like list comprehension
let upper = users.map(u => u.toUpperCase())
// ["ALICE", "BOB", "CAROL", "DAVE"]

// Filter
let long = users.filter(u => u.length > 3)
// ["alice", "carol", "dave"]

// ── Objects (like Python dicts) ─────────────────────
let user = {
    id:    1,
    name:  "Alice",
    email: "alice@example.com",
    role:  "admin"
}

console.log(user.name)         // "Alice" — dot notation
console.log(user["email"])     // "alice@example.com" — bracket notation

// Add/update key
user.age = 28
user.name = "Alice Smith"

// ── If/else — same logic, different syntax ──────────
let role = "admin"

if (role === "admin") {         // === means strict equal
    console.log("Full access")
} else if (role === "user") {
    console.log("Limited access")
} else {
    console.log("No access")
}

// ── Console (like Python print) ─────────────────────
console.log("Hello!")           // print to browser console
console.error("Something broke") // red error message
console.warn("Watch out!")       // yellow warning

// ── Template literals (like Python f-strings) ───────
// Python:  f"Hello, {name}!"
// JS:      `Hello, ${name}!`   ← backticks!

let msg = `Hello, ${user.name}! You are ${user.age} years old.`
console.log(msg)
// ── DOM — reading HTML elements ─────────────────────

// Get element by id
const emailInput = document.getElementById("email")
const errorMsg   = document.getElementById("error-msg")

// Read the value user typed
let emailValue = emailInput.value
console.log(emailValue)

// ── DOM — changing HTML ─────────────────────────────

// Change text
errorMsg.textContent = "Wrong password!"

// Show/hide elements
errorMsg.style.display = "block"    // show
errorMsg.style.display = "none"     // hide

// Add/remove CSS classes
errorMsg.classList.add("visible")
errorMsg.classList.remove("visible")

// Change HTML inside an element
document.getElementById("notes-grid").innerHTML = `
    <div class="note-card">
        <h3>My Note</h3>
        <p>Note content here</p>
    </div>
`

// ── Events — reacting to user actions ───────────────

// When button is clicked
document.getElementById("login-btn").addEventListener("click", function() {
    console.log("Login button clicked!")
})

// Shorter with arrow function
document.getElementById("login-btn").addEventListener("click", () => {
    console.log("Clicked!")
})

// When user types
document.getElementById("email").addEventListener("input", (e) => {
    console.log("User typed:", e.target.value)
})
// ── fetch() — call your FastAPI backend ─────────────

const API = "https://notes-auth-api-5kri.onrender.com"

// GET request — no body needed
async function getNotes() {
    const token = localStorage.getItem("token")

    const response = await fetch(`${API}/notes`, {
        method: "GET",
        headers: {
            "Authorization": `Bearer ${token}`,
            "Content-Type": "application/json"
        }
    })

    const data = await response.json()
    console.log(data)    // {total: 2, notes: [...]}
    return data
}

// POST request — sends JSON body
async function createNote(title, content, tag) {
    const token = localStorage.getItem("token")

    const response = await fetch(`${API}/notes`, {
        method: "POST",
        headers: {
            "Authorization": `Bearer ${token}`,
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            title:   title,
            content: content,
            tag:     tag
        })
    })

    const data = await response.json()
    return data
}

// ── localStorage — store token in browser ───────────

// Save token after login
localStorage.setItem("token", "eyJhbGci...")

// Read token for API calls
const token = localStorage.getItem("token")

// Delete token on logout
localStorage.removeItem("token")
localStorage.removeItem("user")
// Python:
// async def get_notes():
//     result = await db.query(...)
//     return result

// JavaScript — exact same idea!
async function getNotes() {
    const result = await fetch("/notes")  // wait for API
    const data   = await result.json()   // wait for JSON
    return data
}

// The await keyword means:
// "pause here, wait for this to finish,
//  then continue to the next line"

// Always use try/catch for error handling
// (same as Python try/except)
async function loginUser(email, password) {
    try {
        const response = await fetch(`${API}/auth/login`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password })
        })

        if (!response.ok) {
            throw new Error("Login failed")
        }

        const data = await response.json()
        return data

    } catch (error) {
        console.error("Error:", error)
        return null
    }
}
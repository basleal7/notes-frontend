// js/auth.js
const API = "https://notes-auth-api-5kri.onrender.com"

// ── Login ────────────────────────────────────────────
async function login() {
    // 1. get values from form
    const email    = document.getElementById("email").value
    const password = document.getElementById("password").value
    const errorMsg = document.getElementById("error-msg")

    // 2. basic validation
    if (!email || !password) {
        errorMsg.textContent = "Please fill in all fields"
        errorMsg.style.display = "block"
        return
    }

    // 3. call your FastAPI backend
    try {
        const response = await fetch(`${API}/auth/login`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password })
        })

        const data = await response.json()

        // 4. check if login worked
        if (!response.ok) {
            errorMsg.textContent = data.detail || "Login failed"
            errorMsg.style.display = "block"
            return
        }

        // 5. save token to browser storage
        localStorage.setItem("token", data.access_token)

        // 6. redirect to notes page
        window.location.href = "notes.html"

    } catch (error) {
        errorMsg.textContent = "Connection error. Try again."
        errorMsg.style.display = "block"
    }
}

// ── Register ─────────────────────────────────────────
async function register() {
    const name     = document.getElementById("name").value
    const email    = document.getElementById("email").value
    const password = document.getElementById("password").value
    const errorMsg = document.getElementById("error-msg")
    const successMsg = document.getElementById("success-msg")

    // validation
    if (!name || !email || !password) {
        errorMsg.textContent = "Please fill in all fields"
        errorMsg.style.display = "block"
        return
    }

    if (password.length < 8) {
        errorMsg.textContent = "Password must be at least 8 characters"
        errorMsg.style.display = "block"
        return
    }

    try {
        const response = await fetch(`${API}/auth/register`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ name, email, password })
        })

        const data = await response.json()

        if (!response.ok) {
            errorMsg.textContent = data.detail || "Registration failed"
            errorMsg.style.display = "block"
            successMsg.style.display = "none"
            return
        }

        // show success and redirect to login
        successMsg.textContent = `Account created! Welcome, ${data.name}!`
        successMsg.style.display = "block"
        errorMsg.style.display = "none"

        // redirect to login after 2 seconds
        setTimeout(() => {
            window.location.href = "login.html"
        }, 2000)

    } catch (error) {
        errorMsg.textContent = "Connection error. Try again."
        errorMsg.style.display = "block"
    }
}

// ── Logout ────────────────────────────────────────────
function logout() {
    localStorage.removeItem("token")
    window.location.href = "login.html"
}

// ── Check if logged in ────────────────────────────────
function requireAuth() {
    const token = localStorage.getItem("token")
    if (!token) {
        window.location.href = "login.html"
    }
    return token
}
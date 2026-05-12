const API = "http://localhost:5000/api";

/* SIGNUP */
const signupForm = document.getElementById("signupForm");

if (signupForm) {
    signupForm.addEventListener("submit", async (e) => {
        e.preventDefault();

        const username = document.getElementById("username").value;
        const email = document.getElementById("email").value;
        const password = document.getElementById("password").value;
        const confirmPassword = document.getElementById("confirmPassword").value;

        if (password !== confirmPassword) {
            alert("Passwords do not match!");
            return;
        }

        try {
            const response = await fetch(`${API}/auth/signup`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ username, email, password })
            });

            const data = await response.json();

            if (response.ok) {

                // AUTO LOGIN SAVE
                localStorage.setItem("token", data.token);
                localStorage.setItem("username", data.user.username);

                // ANIMATION OUT
                document.body.style.transition = "0.6s ease";
                document.body.style.opacity = "0";
                document.body.style.transform = "scale(0.98)";

                setTimeout(() => {
                    window.location.href = "./dashboard.html";
                }, 600);

            } else {
                alert(data.message || "Signup failed");
            }

        } catch (error) {
            alert("Server error");
        }
    });
}

/* LOGIN */
const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", async (e) => {
        e.preventDefault();

        const email = document.getElementById("email").value;
        const password = document.getElementById("password").value;

        try {
            const response = await fetch(`${API}/auth/login`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email, password })
            });

            const data = await response.json();

            if (response.ok) {
                localStorage.setItem("token", data.token);
                window.location.href = "./dashboard.html";
            } else {
                alert(data.message);
            }

        } catch (error) {
            alert("Server error");
        }
    });
}
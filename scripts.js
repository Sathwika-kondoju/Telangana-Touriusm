const API_URL = "http://localhost:5000/api"; // backend base URL

document.addEventListener("DOMContentLoaded", () => {
    // 🔹 Login form handling
    const loginForm = document.getElementById("loginForm");
    if (loginForm) {
        loginForm.addEventListener("submit", async (e) => {
            e.preventDefault();
            const username = document.getElementById("username").value.trim();
            const password = document.getElementById("password").value.trim();

            try {
                const res = await fetch(`${API_URL}/auth/login`, {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ username, password }),
                });

                const data = await res.json();
                if (res.ok) {
                    localStorage.setItem("token", data.token);
                    localStorage.setItem("user", JSON.stringify(data.user));
                    window.location.href = "dashboard.html";
                } else {
                    alert(data.message || "Login failed");
                }
            } catch (err) {
                console.error(err);
                alert("Server error. Try again later.");
            }
        });
    }

    // 🔹 Signup form handling
    const signupForm = document.getElementById("signupForm"); // Updated to proper ID
    if (signupForm) {
        signupForm.addEventListener("submit", async (e) => {
            e.preventDefault();
            const name = document.getElementById("name").value.trim();
            const email = document.getElementById("email").value.trim();
            const password = document.getElementById("password").value.trim();

            try {
                const res = await fetch(`${API_URL}/auth/signup`, {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ name, email, password }),
                });

                const data = await res.json();
                if (res.ok) {
                    localStorage.setItem("token", data.token);
                    localStorage.setItem("user", JSON.stringify(data.user));
                    window.location.href = "dashboard.html";
                } else {
                    alert(data.message || "Signup failed");
                }
            } catch (err) {
                console.error(err);
                alert("Server error. Try again later.");
            }
        });
    }

    // 🔹 Booking form handling
    const bookingForm = document.getElementById("bookingForm");
    if (bookingForm) {
        bookingForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const name = document.getElementById("name").value;
            const email = document.getElementById("email").value;
            const destination = document.getElementById("destination").value;
            const date = document.getElementById("date").value;

            alert(`Booking successful!\nName: ${name}\nEmail: ${email}\nDestination: ${destination}\nDate: ${date}`);
        });
    }

    // 🔹 Homepage: show username + profile button
    const user = JSON.parse(localStorage.getItem("user"));
    const welcomeText = document.getElementById("welcomeText");
    if (user && welcomeText) {
        welcomeText.textContent = `Welcome, ${user.name}`;
        const profileBtn = document.getElementById("profileBtn");
        if (profileBtn) {
            profileBtn.addEventListener("click", () => {
                window.location.href = "profile.html";
            });
        }
    }

    // 🔹 Profile page: fetch user details + bookings
    if (window.location.pathname.includes("profile.html")) {
        if (!user) {
            window.location.href = "SElogin.html";
        } else {
            document.getElementById("userName").textContent = user.name;
            document.getElementById("userEmail").textContent = user.email;

            fetch(`${API_URL}/bookings/user/${user._id}`, {
                headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
            })
                .then(res => res.json())
                .then(bookings => {
                    const list = document.getElementById("bookingList");
                    list.innerHTML = "";
                    if (!bookings || bookings.length === 0) {
                        list.innerHTML = "<p>No previous bookings found.</p>";
                    } else {
                        bookings.forEach(b => {
                            const div = document.createElement("div");
                            div.classList.add("booking-item");
                            div.innerHTML = `<strong>${b.destination}</strong> - ${new Date(b.date).toLocaleDateString()}`;
                            list.appendChild(div);
                        });
                    }
                })
                .catch(err => {
                    console.error(err);
                    document.getElementById("bookingList").innerHTML = "<p>Error fetching bookings.</p>";
                });
        }

        // 🔹 Logout button
        const logoutBtn = document.getElementById("logoutBtn");
        if (logoutBtn) {
            logoutBtn.addEventListener("click", () => {
                localStorage.clear();
                window.location.href = "SElogin.html";
            });
        }
    }
});

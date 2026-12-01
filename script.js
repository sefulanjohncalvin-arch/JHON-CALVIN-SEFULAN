
/* PAWFECT CARE JAVASCRIPT */

/* MODAL FUNCTIONS */
function openLogin() {
  closeModals();
  document.getElementById("loginModal").style.display = "flex";
}

function openSignup() {
  closeModals();
  document.getElementById("signupModal").style.display = "flex";
}

function closeModals() {
  document.getElementById("loginModal").style.display = "none";
  document.getElementById("signupModal").style.display = "none";
}

/* SHOW PASSWORD */
function togglePassword(id, checkbox) {
  const passwordInput = document.getElementById(id);
  passwordInput.type = checkbox.checked ? "text" : "password";
}

/* ACCOUNT STORAGE */
function getAccounts() {
  try {
    return JSON.parse(localStorage.getItem("pawfectAccounts") || "[]");
  } catch (error) {
    return [];
  }
}

function saveAccounts(accounts) {
  localStorage.setItem("pawfectAccounts", JSON.stringify(accounts));
}

/* SIGN UP */
document.getElementById("signupForm").addEventListener("submit", function(event) {
  event.preventDefault();

  const name = document.getElementById("signupName").value.trim();
  const email = document.getElementById("signupEmail").value.trim().toLowerCase();
  const password = document.getElementById("signupPassword").value;
  const message = document.getElementById("signupMessage");

  if (password.length < 6) {
    message.textContent = "Password must be at least 6 characters.";
    return;
  }

  const accounts = getAccounts();

  const existingAccount = accounts.find(function(account) {
    return account.email === email;
  });

  if (existingAccount) {
    message.textContent = "Email already registered. Please log in.";
    return;
  }

  accounts.push({
    name: name,
    email: email,
    password: password
  });

  try {
    saveAccounts(accounts);

    message.textContent = "Account created successfully! You can now log in.";

    document.getElementById("signupForm").reset();

  } catch (error) {
    message.textContent = "Unable to save account. Please try again.";
  }
});

/* LOGIN */
document.getElementById("loginForm").addEventListener("submit", function(event) {
  event.preventDefault();

  const email = document.getElementById("loginEmail").value.trim().toLowerCase();
  const password = document.getElementById("loginPassword").value;
  const message = document.getElementById("loginMessage");

  const accounts = getAccounts();

  const account = accounts.find(function(item) {
    return item.email === email && item.password === password;
  });

  if (!account) {
    message.textContent = "Incorrect email or password.";
    return;
  }

  message.textContent = "Login successful! Welcome, " + account.name + ".";

  try {
    localStorage.setItem("pawfectSession", JSON.stringify({
      name: account.name,
      email: account.email
    }));
  } catch (error) {}

  document.getElementById("logoutButton").style.display = "inline-block";

  setTimeout(function() {
    closeModals();
    document.getElementById("loginForm").reset();
    message.textContent = "";
  }, 1000);
});

/* LOGOUT */
function logout() {
  try {
    localStorage.removeItem("pawfectSession");
  } catch (error) {}

  document.getElementById("logoutButton").style.display = "none";

  alert("You have logged out successfully!");
}

/* BOOKING SERVICE BUTTON */
function chooseService(service) {
  document.getElementById("serviceSelect").value = service;

  document.getElementById("booking").scrollIntoView({
    behavior: "smooth"
  });
}

/* BOOKING FORM */
document.getElementById("bookingForm").addEventListener("submit", function(event) {
  event.preventDefault();

  const owner = document.getElementById("ownerName").value.trim();
  const pet = document.getElementById("petName").value.trim();
  const service = document.getElementById("serviceSelect").value;
  const date = document.getElementById("bookingDate").value;
  const notes = document.getElementById("notes").value.trim();

  const booking = {
    owner: owner,
    pet: pet,
    service: service,
    date: date,
    notes: notes
  };

  try {
    const bookings = JSON.parse(localStorage.getItem("pawfectBookings") || "[]");

    bookings.push(booking);

    localStorage.setItem("pawfectBookings", JSON.stringify(bookings));

    document.getElementById("bookingMessage").textContent =
      "Thank you, " + owner + "! Your demo booking for " +
      pet + " has been saved.";

    document.getElementById("bookingForm").reset();

  } catch (error) {
    document.getElementById("bookingMessage").textContent =
      "Booking could not be saved. Please try again.";
  }
});

/* CLOSE MODALS WHEN CLICKING OUTSIDE */
document.querySelectorAll(".modal").forEach(function(modal) {
  modal.addEventListener("click", function(event) {
    if (event.target === modal) {
      closeModals();
    }
  });
});

/* RESTORE SESSION */
(function() {
  try {
    const session = localStorage.getItem("pawfectSession");

    if (session) {
      document.getElementById("logoutButton").style.display = "inline-block";
    }
  } catch (error) {}
})();

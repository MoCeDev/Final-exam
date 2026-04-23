async function loadCustomers() {
  const container = document.getElementById("customer-list");

  try {
    const res = await fetch("/api/persons");

    if (!res.ok) {
      throw new Error("Failed to fetch data");
    }

    const data = await res.json();

    // Clear placeholder
    container.innerHTML = "";

    if (data.length === 0) {
      container.innerHTML = "<p>No customers found.</p>";
      return;
    }
    
    function populateForm(person) {
      document.getElementById("customer-id").value = person.id;
      document.getElementById("first-name").value = person.first_name;
      document.getElementById("last-name").value = person.last_name;
      document.getElementById("email").value = person.email;
      document.getElementById("phone").value = person.phone || "";
      document.getElementById("birth-date").value = person.birth_date
        ? person.birth_date.substring(0, 10)
        : "";
    }

    // Create simple list
    data.forEach((person) => {
      const div = document.createElement("div");
      div.className = "customer-card";

      div.innerHTML = `
        <strong>${person.first_name} ${person.last_name}</strong><br>
        Email: ${person.email}<br>
        Phone: ${person.phone || "-"}
      `;

      div.addEventListener("click", () => {
         populateForm(person);
      });

      container.appendChild(div);
    });
  } catch (err) {
    console.error(err);
    container.innerHTML = "<p style='color:red;'>Error loading data</p>";
  }
}

// Run on page load
loadCustomers();
const form = document.getElementById("customerForm");

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const id = document.getElementById("customer-id").value;
  const first_name = document.getElementById("first-name").value;
  const last_name = document.getElementById("last-name").value;
  const email = document.getElementById("email").value;
  const phone = document.getElementById("phone").value;
  const birth_date = document.getElementById("birth-date").value || null;

  const payload = { first_name, last_name, email, phone, birth_date };

  if (id) {
    // UPDATE
    await fetch(`/api/persons/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
  } else {
    // CREATE
    await fetch(`/api/persons`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
  }

  await loadCustomers();
  form.reset();
  document.getElementById("customer-id").value = "";
});


// ------------------------------
// DELETE
// ------------------------------
const deleteBtn = document.getElementById("delete-btn");

deleteBtn.addEventListener("click", async () => {
  const id = document.getElementById("customer-id").value;
  if (!id) return;

  await fetch(`/api/persons/${id}`, {
    method: "DELETE",
  });

  await loadCustomers();
  form.reset();
  document.getElementById("customer-id").value = "";
});


// ------------------------------
// CLEAR FORM
// ------------------------------
document.getElementById("reset-btn").addEventListener("click", () => {
  form.reset();
  document.getElementById("customer-id").value = "";
});

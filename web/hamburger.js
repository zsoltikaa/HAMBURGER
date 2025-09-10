document.addEventListener("DOMContentLoaded", function () {

  const submitButton = document.getElementById("submitBooking");

  submitButton.addEventListener("click", function () {

    const name = document.getElementById("name").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const email = document.getElementById("email").value.trim();
    const seats = parseInt(document.getElementById("seats").value);
    const datetime = document.getElementById("datetime").value;

    if (!name || !phone || !email || isNaN(seats) || !datetime) {

      alert("Kérlek, minden mezőt tölts ki az űrlapon!");
      return;

    }

    fetch("/api/foglalas", {

      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },

      body: JSON.stringify({
        name: name,
        phone: phone,
        email: email,
        seats: seats,
        datetime: datetime,
      }),

    })
      .then((response) => {

        if (response.ok) 
        {
          return response.json();
        } 
        else 
        {
          throw new Error("Szerverhiba");
        }
      })
      .then((data) => {

        if (data.feldolgozva) {
          document.getElementById("name").value = "";
          document.getElementById("phone").value = "";
          document.getElementById("email").value = "";
          document.getElementById("seats").value = "";
          document.getElementById("datetime").value = "";

          alert("Foglalását regisztráltuk!");
        } else 
        {
          alert("A foglalás feldolgozása sikertelen volt.");
        }
      })
      .catch((error) => {
        console.error("Hiba történt:", error);
        alert("Nem sikerült a foglalás. Kérlek, próbáld újra később.");
      });
  });

});

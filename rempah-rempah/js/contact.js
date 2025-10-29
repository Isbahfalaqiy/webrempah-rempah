const form = document.querySelector(".contact-form");

    form.addEventListener("submit", function(e) {
      e.preventDefault();

      const formData = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        phone: document.getElementById("phone").value,
        message: document.getElementById("message").value,
        time: new Date().toLocaleString("id-ID", {
    timeZone: "Asia/Jakarta", dateStyle: "full", timeStyle: "short"
      })
      };

      emailjs.send("service_xvp68w7", "template_g4vai4x", formData)
        .then(
          (response) => {
            console.log("✅ SUCCESS!", response.status, response.text);
            alert("Pesan berhasil dikirim!");
            form.reset();
          },
          (error) => {
            console.error("❌ FAILED...", error);
            alert("Gagal mengirim pesan. Coba lagi nanti.");
          }
        );
    });
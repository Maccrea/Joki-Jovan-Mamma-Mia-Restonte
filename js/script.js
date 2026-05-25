document.addEventListener("DOMContentLoaded", function() {
    
    // Fungsi pembantu manual untuk cek karakter angka (Memenuhi aturan BAN REGEX)
    function validateNumericOnly(inputString) {
        if (inputString.length === 0) return false;
        for (let i = 0; i < inputString.length; i++) {
            let characterCode = inputString.charCodeAt(i);
            // Karakter ASCII angka 0 - 9 berada pada rentang nilai 48 sampai 57
            if (characterCode < 48 || characterCode > 57) {
                return false;
            }
        }
        return true;
    }

    const orderForm = document.getElementById("mammaMiaInteractiveForm");

    if (orderForm) {
        orderForm.addEventListener("submit", function(event) {
            event.preventDefault(); // Mencegah form reload otomatis

            const serviceRadios = document.getElementsByName("serviceOption");
            const nameValue = document.getElementById("guestName").value.trim();
            const phoneValue = document.getElementById("guestPhone").value.trim();
            const dishValue = document.getElementById("dishSelect").value;
            const payValue = document.getElementById("paySelect").value;
            
            const summaryBox = document.getElementById("validationSummary");
            let errorsList = [];

            // VALIDASI 1: Cek komponen radio button
            let radioIsSelected = false;
            for (let i = 0; i < serviceRadios.length; i++) {
                if (serviceRadios[i].checked) {
                    radioIsSelected = true;
                    break;
                }
            }
            if (!radioIsSelected) {
                errorsList.push("- Please select a Service Mode (Pick-up or Delivery).");
            }

            // VALIDASI 2: Cek input text nama (tidak boleh kosong & minimal 3 karakter)
            if (nameValue === "") {
                errorsList.push("- Guest Name field cannot be left blank.");
            } else if (nameValue.length < 3) {
                errorsList.push("- Guest Name must be at least 3 characters long.");
            }

            // VALIDASI 3: Cek input tel nomor hp (tidak boleh kosong & panjang minimal 10 digit)
            if (phoneValue === "" || phoneValue.length < 10) {
                errorsList.push("- Contact Number must be filled and at least 10 digits long.");
            } 
            // VALIDASI 4: Cek input tel nomor hp HARUS ANGKA SEMUA (Menggunakan looping ASCII, bukan regex)
            else if (!validateNumericOnly(phoneValue)) {
                errorsList.push("- Contact Number can only contain valid numeric digits.");
            }

            // VALIDASI 5: Cek pilihan menu dropdown & metode pembayaran
            if (dishValue === "") {
                errorsList.push("- Please choose a main dish from the culinary selection.");
            }
            if (payValue === "") {
                errorsList.push("- Please select your preferred payment method.");
            }

            // Render Output Validasi
            if (errorsList.length > 0) {
                summaryBox.innerHTML = errorsList.join("<br>");
                summaryBox.classList.remove("hidden");
                summaryBox.scrollIntoView({ behavior: 'smooth', block: 'center' });
            } else {
                summaryBox.innerHTML = "";
                summaryBox.classList.add("hidden");
                alert("Grazie! Your authentic order has been submitted successfully.");
                orderForm.reset(); // Mengosongkan form
            }
        });
    }
});
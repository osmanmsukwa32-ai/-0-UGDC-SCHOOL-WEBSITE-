
/* ==========================================
   UGDC PROJECT 03
   SCHOOL WEBSITE JAVASCRIPT ENGINE
========================================== */


/* ==========================================
   1. MOBILE MENU SYSTEM
========================================== */

function toggleMenu() {

    const navbar = document.getElementById("navbar");

    navbar.classList.toggle("active");

}


/* ==========================================
   2. CLOSE MENU AFTER CLICKING LINK
========================================== */

const navLinks = document.querySelectorAll("#navbar a");

navLinks.forEach(function(link) {

    link.addEventListener("click", function() {

        const navbar = document.getElementById("navbar");

        navbar.classList.remove("active");

    });

});


/* ==========================================
   3. SCHOOL ADMISSION WHATSAPP SYSTEM
========================================== */

const admissionForm = document.getElementById("admissionForm");

if (admissionForm) {

    admissionForm.addEventListener("submit", function(event) {

        event.preventDefault();


        // GET STUDENT INFORMATION

        const studentName =
            document.getElementById("studentName").value.trim();

        const studentAge =
            document.getElementById("studentAge").value.trim();

        const parentName =
            document.getElementById("parentName").value.trim();

        const parentPhone =
            document.getElementById("parentPhone").value.trim();

        const classLevel =
            document.getElementById("classLevel").value;


        // CHECK FORM INFORMATION

        if (
            !studentName ||
            !studentAge ||
            !parentName ||
            !parentPhone ||
            !classLevel
        ) {

            alert("Please complete all admission fields.");

            return;

        }


        // CREATE WHATSAPP MESSAGE

        const message =

            "SCHOOL ADMISSION APPLICATION\n\n" +

            "Student Name: " + studentName + "\n" +

            "Student Age: " + studentAge + "\n" +

            "Parent Name: " + parentName + "\n" +

            "Parent Phone: " + parentPhone + "\n" +

            "Class: " + classLevel;


        // SCHOOL WHATSAPP NUMBER
        // Use international digits only.

        const schoolPhone = "265XXXXXXXXX";


        // CREATE WHATSAPP URL

        const whatsappURL =

            "https://wa.me/" +

            schoolPhone +

            "?text=" +

            encodeURIComponent(message);


        // OPEN WHATSAPP

        window.open(whatsappURL, "_blank");

    });

}


/* ==========================================
   4. WEBSITE INITIALIZATION
========================================== */

console.log("UGDC School Website Loaded Successfully!");

console.log("Mobile Navigation System Ready!");

console.log("School Admission System Ready!");


/* ==========================================
   5. SCHOOL CONTACT WHATSAPP SYSTEM
========================================== */

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        // GET CUSTOMER INFORMATION

        const contactName =
            document.getElementById("contactName").value.trim();

        const contactEmail =
            document.getElementById("contactEmail").value.trim();

        const contactMessage =
            document.getElementById("contactMessage").value.trim();


        // VALIDATION

        if (!contactName || !contactEmail || !contactMessage) {

            alert("Please complete all fields.");

            return;

        }


        // CREATE MESSAGE

        const message =
            "SCHOOL CONTACT MESSAGE\n\n" +
            "Name: " + contactName + "\n" +
            "Email: " + contactEmail + "\n" +
            "Message: " + contactMessage;


        // SCHOOL WHATSAPP NUMBER

        const schoolPhone = "265XXXXXXXXX";


        // WHATSAPP URL

        const whatsappURL =
            "https://wa.me/" +
            schoolPhone +
            "?text=" +
            encodeURIComponent(message);


        // OPEN WHATSAPP

        window.open(whatsappURL, "_blank");

    });

}

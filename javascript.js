const FName = document.getElementById("FName");
const LName = document.getElementById("LName");
const Email = document.getElementById("Email");
const CEmail = document.getElementById("CEmail");
const Pass = document.getElementById("Pass");
const CPass = document.getElementById("CPass");
const Mobile = document.getElementById("Mobile");

let RegName = /^[A-Za-z]+$/;
FName.addEventListener("input", function () {
    if (!RegName.test(FName.value) && FName.value) {
        document.getElementById("SFName").innerHTML = "Must contain letters only.";
    } else {
        document.getElementById("SFName").innerHTML = "";

    }
})

LName.addEventListener("input", function () {
    if (!RegName.test(LName.value) && LName.value) {
        document.getElementById("SLName").innerHTML = "Must contain letters only.";
    } else {
        document.getElementById("SLName").innerHTML = "";
    }
})

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
Email.addEventListener("input", function () {
    if (!emailRegex.test(Email.value) && Email.value) {
        document.getElementById("SEmail").innerHTML = "Must be valid Email";
    } else {
        document.getElementById("SEmail").innerHTML = "";
    }
})
CEmail.addEventListener("input", function () {
    if (Email.value && CEmail.value) {
        if (Email.value != CEmail.value)
            document.getElementById("SCEmail").innerHTML = "Emails do not match.";
        else
            document.getElementById("SCEmail").innerHTML = "";
    } else {
        document.getElementById("SCEmail").innerHTML = "";
    }
})

const passRe = /^[A-Z](?=.*\d{2,})(?=.*[@$!%*?&]).{7,31}$/;
Pass.addEventListener("input", function () {
    if (!passRe.test(Pass.value) && Pass.value) {
        document.getElementById("SPass").innerHTML = "Password must start with a capital letter, contain at least 2 numbers, 1 special character, and be 8–32 characters long.";
    } else {
        document.getElementById("SPass").innerHTML = "";
    }
})
CPass.addEventListener("input", function () {
    if (Pass.value && CPass.value) {
        if (Pass.value != CPass.value)
            document.getElementById("SCPass").innerHTML = "Password do not match.";
        else
            document.getElementById("SCPass").innerHTML = "";
    } else {
        document.getElementById("SCPass").innerHTML = "";
    }
})

const RegMo=/07[789]\d{7}/;
Mobile.addEventListener("input", function () {
    if (!RegMo.test(Mobile.value) && Mobile.value) {
        document.getElementById("SMobile").innerHTML = "Invali Mobile Number";
    } else {
        document.getElementById("SMobile").innerHTML = "";
    }
})


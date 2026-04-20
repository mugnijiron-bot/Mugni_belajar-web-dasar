// ============================
// ANIMASI SAAT WEBSITE DIBUKA
// ============================

document.addEventListener("DOMContentLoaded", function(){

    const container = document.querySelector("main");

    container.style.opacity = "0";
    container.style.transform = "translateY(30px)";

    setTimeout(()=>{
        container.style.transition = "1s";
        container.style.opacity = "1";
        container.style.transform = "translateY(0)";
    },200);

});


// ============================
// VALIDASI FORM
// ============================

const form = document.querySelector("form");

form.addEventListener("submit", function(event){

    const name = document.getElementById("name").value;
    const number = document.getElementById("number").value;
    const date = document.getElementById("date").value;

    if(name === "" || number === "" || date === ""){
        alert("⚠️ Semua data harus diisi terlebih dahulu!");
        event.preventDefault();
    }else{
        alert("✅ Pendaftaran berhasil! Terima kasih sudah bergabung di Mugni Coding.");
    }

});


// ============================
// ANIMASI GAMBAR TRAINER
// ============================

const trainerImg = document.querySelector(".trainer img");

trainerImg.addEventListener("mouseover", function(){
    trainerImg.style.transform = "scale(1.1) rotate(2deg)";
});

trainerImg.addEventListener("mouseout", function(){
    trainerImg.style.transform = "scale(1)";
});


// ============================
// SMOOTH SCROLL
// ============================

document.querySelectorAll("a").forEach(anchor => {

    anchor.addEventListener("click", function(e){

        if(this.hash !== ""){
            e.preventDefault();

            const target = document.querySelector(this.hash);

            if(target){
                target.scrollIntoView({
                    behavior:"smooth"
                });
            }
        }

    });

});


// ============================
// PESAN SELAMAT DATANG
// ============================

setTimeout(function(){
    console.log("Selamat datang di Mugni Coding 🚀");
},1000);
document.getElementById("formPesan").addEventListener("submit", function(e){

    e.preventDefault();


    let nama = document.getElementById("nama").value;

    let layanan = document.getElementById("layanan").value;

    let ket = document.getElementById("ket").value;



    let pesanan = {

        nama:nama,

        layanan:layanan,

        keterangan:ket

    };



    let dataLama = JSON.parse(localStorage.getItem("pesanan")) || [];



    dataLama.push(pesanan);



    localStorage.setItem(
        "pesanan",
        JSON.stringify(dataLama)
    );



    alert("Pesanan berhasil dikirim!");



    document.getElementById("formPesan").reset();


});
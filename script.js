// VALIDASI
document.getElementById("formData").addEventListener("submit", function(e) {
    e.preventDefault();

    let nama = document.getElementById("nama");
    let email = document.getElementById("email");
    let password = document.getElementById("password");
    let umur = document.getElementById("umur");

    let valid = true;

    function error(input, msg) {
        input.nextElementSibling.innerText = msg;
        valid = false;
    }

    function clear(input) {
        input.nextElementSibling.innerText = "";
    }

    if (nama.value === "") error(nama, "Isi nama!");
    else clear(nama);

    if (!email.value.includes("@")) error(email, "Email salah!");
    else clear(email);

    if (password.value.length < 6) error(password, "Min 6 karakter!");
    else clear(password);

    if (umur.value <= 0) error(umur, "Umur tidak valid!");
    else clear(umur);

    if (valid) alert("Data berhasil dikirim!");
});


// DATA ARRAY
let arr = [
    { nama: "Tes Darah" },
    { nama: "USG" },
    { nama: "Cek Mata" },
    { nama: "Suntik Vitamin" }
];

let output = document.getElementById("output");

function tampil() {
    output.innerHTML = "";
    arr.forEach((item, i) => {
        output.innerHTML += `
            <li>
                ${item.nama}
                <button onclick="hapus(${i})">Hapus</button>
            </li>
        `;
    });
}

function tambah() {
    let val = document.getElementById("inputData").value;
    if (val !== "") {
        arr.push({ nama: val });
        tampil();
    }
}

function hapus(i) {
    arr.splice(i, 1);
    tampil();
}

tampil();
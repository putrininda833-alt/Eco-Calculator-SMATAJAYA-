/**
 * Script.js - Eco-Calculator Logika
 * Dibuat untuk menghitung estimasi emisi karbon harian/bulanan.
 */

// Konstanta Faktor Emisi (Satuan: kg CO2 per unit)
const FAKTOR_LISTRIK = 0.85; // kg CO2 per kWh
const FAKTOR_BENSIN = 2.3;   // kg CO2 per Liter
const FAKTOR_SURYA = 0.42;   // Penghematan rata-rata (50% dari emisi listrik)

let myChart; // Variabel global untuk menampung instance Chart.js

function hitungKarbon() {
    // 1. Mengambil data input
    const kwh = parseFloat(document.getElementById('inputListrik').value) || 0;
    const bensin = parseFloat(document.getElementById('inputBensin').value) || 0;

    // Validasi sederhana: Jangan jalankan jika input kosong
    if (kwh === 0 && bensin === 0) {
        alert("Mohon masukkan data penggunaan energi kamu.");
        return;
    }

    // 2. Perhitungan Emisi
    const emisiListrik = kwh * FAKTOR_LISTRIK;
    const emisiBensin = bensin * FAKTOR_BENSIN;
    // Perbaikan: Total Emisi dihitung ulang saat aksi nyata (di updateTampilanFinal)
    emisiAwal = emisiListrik + emisiBensin; // Tetapkan emisi awal sebelum pengurangan

    // Terapkan pengurangan aksi nyata segera setelah perhitungan awal
    updateTampilanFinal(); 

    // 4. Analisis Solusi (Energi Terbarukan)
    tampilkanTips(emisiListrik, emisiBensin);

    // 5. Visualisasi Grafik
    renderGrafik(emisiListrik, emisiBensin);
}

function tampilkanTips(listrik, bensin) {
    const areaSolusi = document.getElementById('solusiArea');
    const tipsTeks = document.getElementById('tipsTeks');
    
    areaSolusi.classList.remove('d-none'); // Tampilkan box tips

    // Logika pemilihan tips
    if (listrik > bensin) {
        tipsTeks.innerHTML = `
            <strong>Solusi Surya:</strong> Emisi listrikmu dominan. Dengan memasang panel surya 
            di atap rumah, kamu bisa mengurangi hingga <strong>${(listrik * 0.5).toFixed(1)} kg CO2</strong> per bulan!
        `;
    } else if (bensin > listrik) {
        tipsTeks.innerHTML = `
            <strong>Solusi Mobilitas Hijau:</strong> Emisi bensinmu tinggi. Cobalah beralih ke 
            transportasi umum atau sepeda untuk jarak dekat. Jika beralih ke motor listrik, 
            kamu bisa menghemat emisi karbon secara signifikan.
        `;
    } else {
        tipsTeks.innerHTML = `
            <strong>Gaya Hidup Hemat:</strong> Jejak karbonmu seimbang. Mulailah matikan peralatan 
            elektronik yang tidak terpakai dan gunakan transportasi ramah lingkungan.
        `;
    }
}

function renderGrafik(valListrik, valBensin) {
    const ctx = document.getElementById('myChart').getContext('2d');
    
    // Hapus chart lama agar tidak bertumpuk saat dihitung ulang
    if (myChart) {
        myChart.destroy();
    }

    myChart = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['Emisi Listrik', 'Emisi Bensin'],
            datasets: [{
                data: [valListrik, valBensin],
                backgroundColor: ['#f1c40f', '#e74c3c'], // Kuning & Merah
                borderWidth: 0,
                hoverOffset: 10
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: { font: { family: 'Poppins' } }
                }
            }
        }
    });
}

let emisiAwal = 0; 
let totalPengurangan = 0;

// Fungsi tambahan untuk menangani checklist
function hitungAksiNyata(checkbox) {
    const nilai = parseFloat(checkbox.value);
    if (checkbox.checked) {
        totalPengurangan += nilai;
    } else {
        totalPengurangan -= nilai;
    }
    updateTampilanFinal();
}

function updateTampilanFinal() {
    let hasilAkhir = emisiAwal - totalPengurangan;
    if (hasilAkhir < 0) hasilAkhir = 0;

    // Menampilkan angka yang sudah dikurangi ke layar
    document.getElementById('totalOutput').innerHTML = `${hasilAkhir.toFixed(2)} <small class="fs-6">kg CO2/bln</small>`;
}
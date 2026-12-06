// --- AMBIL ELEMEN DOM ---
const toggleLamp = document.getElementById("toggle-lamp");
const statusLamp = document.getElementById("status-lamp");
const deviceLamp = document.getElementById("device-lamp");

const toggleAc = document.getElementById("toggle-ac");
const statusAc = document.getElementById("status-ac");
const deviceAc = document.getElementById("device-ac");

const toggleTv = document.getElementById("toggle-tv");
const statusTv = document.getElementById("status-tv");
const deviceTv = document.getElementById("device-tv");

const masterStatus = document.getElementById("master-status");

// --- FUNGSI UPDATE STATUS PERANGKAT ---
function updateSmartHomeState() {
    let activeCount = 0;

    // 1. Cek Lampu
    if (toggleLamp.checked) {
        statusLamp.textContent = "Menyala ✨";
        statusLamp.className = "status-on";
        deviceLamp.classList.add("active-lamp");
        activeCount++;
    } else {
        statusLamp.textContent = "Mati";
        statusLamp.className = "status-off";
        deviceLamp.classList.remove("active-lamp");
    }

    // 2. Cek AC
    if (toggleAc.checked) {
        statusAc.textContent = "Menyala (22°C) ❄️";
        statusAc.className = "status-on";
        deviceAc.classList.add("active-ac");
        activeCount++;
    } else {
        statusAc.textContent = "Mati";
        statusAc.className = "status-off";
        deviceAc.classList.remove("active-ac");
    }

    // 3. Cek TV
    if (toggleTv.checked) {
        statusTv.textContent = "Menyala (Netflix) 📺";
        statusTv.className = "status-on";
        deviceTv.classList.add("active-tv");
        activeCount++;
    } else {
        statusTv.textContent = "Standby";
        statusTv.className = "status-off";
        deviceTv.classList.remove("active-tv");
    }

    // Perbarui Master Status Footer
    if (activeCount === 3) {
        masterStatus.textContent = "Semua perangkat menyala boros listrik! ⚡";
    } else if (activeCount > 0) {
        masterStatus.textContent = `${activeCount} perangkat sedang aktif bekerja. 🏡`;
    } else {
        masterStatus.textContent = "Semua perangkat dalam keadaan aman & mati. 🌙";
    }
}

// --- EVENT LISTENERS ---
toggleLamp.addEventListener("change", updateSmartHomeState);
toggleAc.addEventListener("change", updateSmartHomeState);
toggleTv.addEventListener("change", updateSmartHomeState);

// Inisialisasi awal
updateSmartHomeState();

const channelID = 3221854;
let jumlahData = 60;

function updateDashboard() {
  // paksa reload grafik (anti cache)
  document.getElementById("arus").src =
    `https://thingspeak.com/channels/${channelID}/charts/1?results=${jumlahData}&dynamic=true&t=${Date.now()}`;

  document.getElementById("tegangan").src =
    `https://thingspeak.com/channels/${channelID}/charts/2?results=${jumlahData}&dynamic=true&t=${Date.now()}`;

  loadTable(jumlahData);
}

function ubahData(jumlah) {
  jumlahData = jumlah;
  updateDashboard();
}

function loadTable(jumlah) {
  fetch(`https://api.thingspeak.com/channels/${channelID}/feeds.json?results=${jumlah}&t=${Date.now()}`)
    .then(res => res.json())
    .then(data => {
      const tbody = document.querySelector("#dataTable tbody");
      tbody.innerHTML = "";

      data.feeds.forEach((row, i) => {
        const arus = parseFloat(row.field1);
        const tegangan = parseFloat(row.field2);
        const daya = (!isNaN(arus) && !isNaN(tegangan))
          ? (arus * tegangan).toFixed(2)
          : "-";

        tbody.innerHTML += `
          <tr>
            <td>${i + 1}</td>
            <td>${new Date(row.created_at).toLocaleString()}</td>
            <td>${row.field1 ?? "-"}</td>
            <td>${row.field2 ?? "-"}</td>
            <td>${daya}</td>
          </tr>`;
      });
    });
}

// auto refresh tiap 15 detik
setInterval(updateDashboard, 15000);

// load awal
updateDashboard();

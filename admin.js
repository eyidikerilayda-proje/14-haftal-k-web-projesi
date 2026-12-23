(function () {
    const STORAGE_KEY = "neYapalimGames";

    // Verileri localStorage'dan al
    function getRecords() {
        const data = localStorage.getItem(STORAGE_KEY);
        if (data) {
            try {
                return JSON.parse(data);
            } catch (e) {
                return [];
            }
        }
        return typeof GAMES !== "undefined" ? GAMES : [];
    }

    // Verileri localStorage'a kaydet
    function saveRecords(list) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    }

    // HTML elemanları
    const statTotal = document.getElementById("stat-total");
    const statGames = document.getElementById("stat-games");
    const statEvents = document.getElementById("stat-events");
    const recentList = document.getElementById("recent-list");

    const form = document.getElementById("record-form");
    const formTitle = document.getElementById("form-title");
    const editIdInput = document.getElementById("edit-id");
    const typeInput = document.getElementById("type");
    const nameInput = document.getElementById("name");
    const minInput = document.getElementById("min-players");
    const maxInput = document.getElementById("max-players");
    const descInput = document.getElementById("description");
    const submitBtn = document.getElementById("submit-btn");
    const cancelBtn = document.getElementById("cancel-btn");

    const searchInput = document.getElementById("search-input");
    const tbody = document.getElementById("records-tbody");

    // Dashboard istatistiklerini ve son eklenenleri güncelle
    function renderDashboard(records) {
        statTotal.textContent = records.length;
        statGames.textContent = records.filter(r => r.t === "o").length;
        statEvents.textContent = records.filter(r => r.t === "e").length;

        recentList.innerHTML = "";
        const recents = [...records].reverse().slice(0, 5);
        if (recents.length === 0) {
            recentList.innerHTML = "<li>Henüz kayıt bulunmuyor.</li>";
            return;
        }
        recents.forEach(item => {
            const li = document.createElement("li");
            const tur = item.t === "o" ? "Oyun" : "Etkinlik";
            li.textContent = `#${item.id} - ${item.n} (${tur}, ${item.a}-${item.b} kişi)`;
            recentList.appendChild(li);
        });
    }

    // Tabloyu çiz (Arama filtresi dahil)
    function renderTable() {
        const records = getRecords();
        renderDashboard(records);

        const query = searchInput.value.trim().toLowerCase();
        const filtered = records.filter(r =>
            r.n.toLowerCase().includes(query) ||
            r.d.toLowerCase().includes(query) ||
            String(r.id).includes(query)
        );

        tbody.innerHTML = "";
        if (filtered.length === 0) {
            tbody.innerHTML = `<tr><td colspan="6" style="text-align:center;">Eşleşen kayıt bulunamadı.</td></tr>`;
            return;
        }

        filtered.forEach(item => {
            const tr = document.createElement("tr");
            const turText = item.t === "o" ? "Oyun" : "Etkinlik";

            tr.innerHTML = `
                <td>${item.id}</td>
                <td><span class="badge ${item.t}">${turText}</span></td>
                <td><strong>${item.n}</strong></td>
                <td>${item.a} - ${item.b} kişi</td>
                <td>${item.d}</td>
                <td class="actions-cell">
                    <button class="btn edit" onclick="editRecord(${item.id})">Düzenle</button>
                    <button class="btn delete" onclick="deleteRecord(${item.id})">Sil</button>
                </td>
            `;
            tbody.appendChild(tr);
        });
    }

    // Formu sıfırla
    function resetForm() {
        form.reset();
        editIdInput.value = "";
        formTitle.textContent = "Yeni Kayıt Ekle";
        submitBtn.textContent = "Kaydet";
        cancelBtn.style.display = "none";
    }

    // Ekleme ve Güncelleme işlemi
    form.addEventListener("submit", function (e) {
        e.preventDefault();

        const type = typeInput.value;
        const name = nameInput.value.trim();
        const min = parseInt(minInput.value, 10);
        const max = parseInt(maxInput.value, 10);
        const desc = descInput.value.trim();

        if (!name || !desc || isNaN(min) || isNaN(max)) {
            alert("Lütfen tüm zorunlu alanları doldurun.");
            return;
        }

        if (min > max) {
            alert("En az kişi sayısı, en çok kişi sayısından büyük olamaz.");
            return;
        }

        const records = getRecords();
        const editId = editIdInput.value;

        if (editId) {
            // Güncelleme (Update)
            const idx = records.findIndex(r => r.id === parseInt(editId, 10));
            if (idx !== -1) {
                records[idx] = {
                    id: parseInt(editId, 10),
                    t: type,
                    n: name,
                    a: min,
                    b: max,
                    d: desc
                };
            }
        } else {
            // Yeni Kayıt Ekleme (Create)
            const maxId = records.reduce((m, r) => Math.max(m, r.id || 0), 0);
            records.push({
                id: maxId + 1,
                t: type,
                n: name,
                a: min,
                b: max,
                d: desc
            });
        }

        saveRecords(records);
        resetForm();
        renderTable();
    });

    // İptal butonu
    cancelBtn.addEventListener("click", resetForm);

    // Arama kutusu
    searchInput.addEventListener("input", renderTable);

    // Düzenle butonuna basınca bilgileri forma aktar
    window.editRecord = function (id) {
        const records = getRecords();
        const item = records.find(r => r.id === id);
        if (!item) return;

        editIdInput.value = item.id;
        typeInput.value = item.t;
        nameInput.value = item.n;
        minInput.value = item.a;
        maxInput.value = item.b;
        descInput.value = item.d;

        formTitle.textContent = `Kaydı Düzenle (ID: #${item.id})`;
        submitBtn.textContent = "Güncelle";
        cancelBtn.style.display = "inline-block";

        document.getElementById("form-section").scrollIntoView({ behavior: "smooth" });
    };

    // Sil butonuna basınca onay al ve sil
    window.deleteRecord = function (id) {
        const onay = confirm("Bu kaydı silmek istediğinize emin misiniz?");
        if (!onay) return;

        const records = getRecords().filter(r => r.id !== id);
        saveRecords(records);
        if (editIdInput.value && parseInt(editIdInput.value, 10) === id) {
            resetForm();
        }
        renderTable();
    };

    // İlk açılışta tabloyu ve istatistikleri çiz
    renderTable();
})();
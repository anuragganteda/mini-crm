const row = `
  <tr style="animation: fadeUp 0.5s ease">
    <td>${lead.name}</td>
    <td>${lead.email}</td>
    <td>
      <select onchange="updateStatus('${lead._id}', this.value)">
        <option ${lead.status === "new" ? "selected" : ""}>new</option>
        <option ${lead.status === "contacted" ? "selected" : ""}>contacted</option>
        <option ${lead.status === "converted" ? "selected" : ""}>converted</option>
      </select>
    </td>
    <td>${lead.notes || "-"}</td>
    <td>
      <button class="btn-delete" onclick="deleteLead('${lead._id}')">Delete</button>
    </td>
  </tr>
`;
document.querySelector(".btn").addEventListener("click", function (e) {
    const circle = document.createElement("span");
    const diameter = Math.max(this.clientWidth, this.clientHeight);

    circle.style.width = circle.style.height = `${diameter}px`;
    circle.style.left = `${e.offsetX - diameter / 2}px`;
    circle.style.top = `${e.offsetY - diameter / 2}px`;

    this.appendChild(circle);

    setTimeout(() => circle.remove(), 600);
});
async function deleteLead(id) {
    const row = event.target.closest("tr");
    row.style.opacity = "0";
    row.style.transform = "translateX(50px)";

    setTimeout(async () => {
        await fetch(`${API_URL}/${id}`, {
            method: "DELETE"
        });
        loadLeads();
    }, 300);
}
async function loadLeads(search = "") {
    const res = await fetch(API_URL);
    const leads = await res.json();

    const filtered = leads.filter(l =>
        l.name.toLowerCase().includes(search.toLowerCase()) ||
        l.email.toLowerCase().includes(search.toLowerCase())
    );

    updateStats(filtered);

    const table = document.getElementById("leadTable");
    table.innerHTML = "";

    filtered.forEach(lead => {
        const row = `
      <tr style="animation: fadeUp 0.5s ease">
        <td>${lead.name}</td>
        <td>${lead.email}</td>
        <td>
          <select onchange="updateStatus('${lead._id}', this.value)">
            <option ${lead.status === "new" ? "selected" : ""}>new</option>
            <option ${lead.status === "contacted" ? "selected" : ""}>contacted</option>
            <option ${lead.status === "converted" ? "selected" : ""}>converted</option>
          </select>
        </td>
        <td>${lead.notes || "-"}</td>
        <td>
          <button class="btn-delete" onclick="deleteLead('${lead._id}')">Delete</button>
        </td>
      </tr>
    `;
        table.innerHTML += row;
    });
}
function animateCounter(id, value) {
    let count = 0;
    const step = value / 20;

    const interval = setInterval(() => {
        count += step;
        if (count >= value) {
            document.getElementById(id).innerText = value;
            clearInterval(interval);
        } else {
            document.getElementById(id).innerText = Math.floor(count);
        }
    }, 30);
}

function updateStats(leads) {
    const total = leads.length;
    const converted = leads.filter(l => l.status === "converted").length;
    const contacted = leads.filter(l => l.status === "contacted").length;

    animateCounter("totalLeads", total);
    animateCounter("convertedLeads", converted);
    animateCounter("contactedLeads", contacted);
}
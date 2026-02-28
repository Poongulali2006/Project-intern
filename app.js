const API_URL = "https://fedskillstest.coalitiontechnologies.workers.dev/patients";
const AUTH_KEY = "Basic Y29hbGl0aW9uOnNraWxscy10ZXN0";


async function fetchPatient() {
  const res = await fetch(API_URL, { headers: { Authorization: AUTH_KEY } });
  const data = await res.json();
  return data.find((p) => p.name === "Jessica Taylor");
}


async function loadDashboard() {
  const patient = await fetchPatient();
  if (!patient) return alert("Patient not found");

  
  document.getElementById("profile-pic").src = patient.profile_picture;
  document.getElementById("p-name").textContent = patient.name;
  document.getElementById("p-gender").textContent = `Gender: ${patient.gender}`;
  document.getElementById("p-dob").textContent = `DOB: ${patient.date_of_birth}`;
  document.getElementById("p-contact").textContent = patient.phone || "N/A";
  document.getElementById("p-emergency").textContent = patient.emergency_contact || "N/A";
  document.getElementById("p-insurance").textContent = patient.insurance_type || "N/A";

 
  const latest = patient.diagnosis_history.slice(-1)[0];
  document.getElementById("resp-rate").textContent = latest.respiratory_rate.value;
  document.getElementById("resp-level").textContent = latest.respiratory_rate.levels;
  document.getElementById("temp").textContent = `${latest.temperature.value}°F`;
  document.getElementById("temp-level").textContent = latest.temperature.levels;
  document.getElementById("heart-rate").textContent = latest.heart_rate.value;
  document.getElementById("heart-level").textContent = latest.heart_rate.levels;


  const history = patient.diagnosis_history.slice(-6);
  const labels = history.map((h) => `${h.month} ${h.year}`);
  const systolic = history.map((h) => h.blood_pressure.systolic.value);
  const diastolic = history.map((h) => h.blood_pressure.diastolic.value);

  const ctx = document.getElementById("bpChart").getContext("2d");
  new Chart(ctx, {
    type: "line",
    data: {
      labels,
      datasets: [
        {
          label: "Systolic",
          data: systolic,
          borderColor: "#0b66ff",
          tension: 0.3,
          fill: false,
          borderWidth: 2,
        },
        {
          label: "Diastolic",
          data: diastolic,
          borderColor: "#ff6384",
          tension: 0.3,
          fill: false,
          borderWidth: 2,
        },
      ],
    },
    options: {
      responsive: true,
      plugins: {
        legend: { position: "top" },
      },
      scales: {
        y: { beginAtZero: false },
      },
    },
  });

  
  const tbody = document.querySelector("#diag-table tbody");
  patient.diagnostic_list.forEach((d) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${d.name}</td>
      <td>${d.description}</td>
      <td>${d.status}</td>
    `;
    tbody.appendChild(row);
  });

  
  const labList = document.getElementById("lab-results");
  patient.lab_results.forEach((r) => {
    const li = document.createElement("li");
    li.textContent = r;
    labList.appendChild(li);
  });
}

document.addEventListener("DOMContentLoaded", loadDashboard);

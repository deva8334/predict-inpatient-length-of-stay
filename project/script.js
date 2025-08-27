document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('predictionForm');
  const resultDiv = document.getElementById('result');
  const historyDiv = document.getElementById('history');

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    // Get all values
    const name = document.getElementById('patientName').value.trim();
    const age = parseInt(document.getElementById('age').value);
    const gender = document.getElementById('gender').value;
    const disease = document.getElementById('disease').value;
    const surgery = document.getElementById('surgery').value;

    if (!name || isNaN(age) || !gender || !disease || !surgery) {
      alert("Please complete all fields.");
      return;
    }

    // Predict LOS
    let los = 2;

    switch (disease) {
      case 'Cardiac': los += 5; break;
      case 'Orthopedic': los += 4; break;
      case 'Respiratory': los += 3; break;
      case 'Infectious': los += 2; break;
      default: los += 1;
    }

    switch (surgery) {
      case 'Major': los += 5; break;
      case 'Minor': los += 2; break;
    }

    if (age >= 65) los += 2;

    // Show result
    resultDiv.style.display = 'block';
    resultDiv.innerHTML = `
      <h3>📊 Prediction Result</h3>
      <p><strong>Name:</strong> ${name}</p>
      <p><strong>Age:</strong> ${age} | <strong>Gender:</strong> ${gender}</p>
      <p><strong>Disease:</strong> ${disease} | <strong>Surgery:</strong> ${surgery}</p>
      <p style="font-size: 18px;"><strong>🕒 Predicted Stay:</strong> ${los} days</p>
    `;

    // Save to history
    const entry = document.createElement('div');
    entry.className = 'history-entry';
    entry.innerText = `${name} → ${los} days (${disease}, ${surgery})`;
    historyDiv.appendChild(entry);

    resultDiv.scrollIntoView({ behavior: 'smooth' });
  });

  form.addEventListener('reset', () => {
    resultDiv.style.display = 'none';
    resultDiv.innerHTML = '';
  });
});

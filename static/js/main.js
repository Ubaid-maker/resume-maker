// Step navigation
function nextStep(step) {
  // Validate step 1
  if (step === 2) {
    const name = document.querySelector('[name="name"]').value.trim();
    const email = document.querySelector('[name="email"]').value.trim();
    const role = document.querySelector('[name="role"]').value.trim();
    if (!name || !email || !role) {
      alert('Please fill in Name, Email, and Job Title to continue.');
      return;
    }
  }

  // Hide all steps
  document.querySelectorAll('.form-step').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.step').forEach(s => s.classList.remove('active'));

  // Show target step
  document.getElementById(`step-${step}`).classList.add('active');
  document.getElementById(`step-indicator-${step}`).classList.add('active');

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Collect all form data
function collectFormData() {
  const form = document.getElementById('resume-form');
  const data = {};
  form.querySelectorAll('input, textarea').forEach(el => {
    data[el.name] = el.value.trim();
  });
  return data;
}

// Form submission
document.getElementById('resume-form').addEventListener('submit', async function (e) {
  e.preventDefault();

  const data = collectFormData();

  if (!data.projects) {
    alert('Please add at least one project.');
    return;
  }

  // Show loading state
  const btn = document.getElementById('generate-btn');
  const btnText = document.getElementById('btn-text');
  const btnLoader = document.getElementById('btn-loader');
  btn.disabled = true;
  btnText.style.display = 'none';
  btnLoader.style.display = 'inline';

  try {
    const response = await fetch('/generate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });

    const result = await response.json();

    if (result.success) {
      // Save to sessionStorage and redirect
      sessionStorage.setItem('resumeData', JSON.stringify(result));
      window.location.href = '/resume';
    } else {
      alert('Error: ' + result.error);
      btn.disabled = false;
      btnText.style.display = 'inline';
      btnLoader.style.display = 'none';
    }
  } catch (err) {
    alert('Something went wrong. Make sure Flask is running and GROQ_API_KEY is set.');
    btn.disabled = false;
    btnText.style.display = 'inline';
    btnLoader.style.display = 'none';
  }
});

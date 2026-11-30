/* ==========================================================================
   Stratium Innovative India - Main JavaScript
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Mobile Menu Toggle
  const mobileToggle = document.getElementById('mobileToggle');
  const navMenu = document.getElementById('navMenu');

  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', () => {
      navMenu.classList.toggle('show');
      const isExpanded = navMenu.classList.contains('show');
      mobileToggle.setAttribute('aria-expanded', isExpanded);
    });
  }

  // 2. Quick Job Dropdown Redirection (Home Hero & Global)
  const quickJobForm = document.getElementById('quickJobForm');
  const quickJobSelect = document.getElementById('quickJobSelect');

  if (quickJobForm && quickJobSelect) {
    quickJobForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const selectedValue = quickJobSelect.value;
      if (selectedValue) {
        window.location.href = selectedValue;
      } else {
        showToast('Please select a position from the dropdown');
      }
    });

    // Auto navigate on change if desired
    quickJobSelect.addEventListener('change', () => {
      if (quickJobSelect.value) {
        window.location.href = quickJobSelect.value;
      }
    });
  }

  // 3. Resume Submission Form Handler
  const resumeForm = document.getElementById('resumeSubmitForm');
  if (resumeForm) {
    resumeForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('candidateName')?.value || 'Candidate';
      showToast(`Thank you, ${name}! Your resume has been submitted safely. Our Bangalore recruitment team will contact you soon. Remember: We never charge any placement fees!`);
      resumeForm.reset();
    });
  }

  // 4. Client / Employer Contact Form Handler
  const clientContactForm = document.getElementById('clientContactForm');
  if (clientContactForm) {
    clientContactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const company = document.getElementById('companyName')?.value || 'Valued Client';
      showToast(`Inquiry received from ${company}! Our Senior Recruitment Partner will reach out within 24 hours.`);
      clientContactForm.reset();
    });
  }

  // 5. General Contact Form Handler
  const generalContactForm = document.getElementById('generalContactForm');
  if (generalContactForm) {
    generalContactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      showToast('Thank you for contacting Stratium Innovative India! We have received your message.');
      generalContactForm.reset();
    });
  }

  // 6. Template & Free Resource Download Triggers
  const downloadBtns = document.querySelectorAll('.btn-download-resource');
  downloadBtns.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const resourceName = btn.getAttribute('data-resource') || 'Resource Template';
      showToast(`Preparing free download: ${resourceName}. Thank you for using Stratium Career Resources!`);
    });
  });

  // 7. Job Filtering (on jobs.html)
  const jobFilterBtns = document.querySelectorAll('.job-filter-btn');
  const jobCards = document.querySelectorAll('.job-card-item');

  if (jobFilterBtns.length > 0 && jobCards.length > 0) {
    jobFilterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        jobFilterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const filter = btn.getAttribute('data-filter');

        jobCards.forEach((card) => {
          if (filter === 'all' || card.getAttribute('data-category') === filter) {
            card.style.display = 'flex';
          } else {
            card.style.display = 'none';
          }
        });
      });
    });
  }

  // 8. Auto-populate year
  const yearEls = document.querySelectorAll('.current-year');
  const currYear = new Date().getFullYear();
  yearEls.forEach(el => el.textContent = currYear);
});

// Toast notification function
function showToast(message) {
  let toast = document.getElementById('siteToast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'siteToast';
    toast.className = 'toast-msg';
    document.body.appendChild(toast);
  }

  toast.innerHTML = `<span>🛡️</span> <span>${message}</span>`;
  toast.classList.add('show');

  setTimeout(() => {
    toast.classList.remove('show');
  }, 4500);
}

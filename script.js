let selectedCourse = null;

const selectButtons = document.querySelectorAll('.btn-select');
const selectedBanner = document.getElementById('selectedBanner');
const bannerCourseName = document.getElementById('bannerCourseName');
const bannerClose = document.getElementById('bannerClose');
const selectedSection = document.getElementById('selectedSection');
const selectedTitle = document.getElementById('selectedCourseTitle');
const selectedCode = document.getElementById('selectedCourseCode');
const clearBtn = document.getElementById('clearBtn');
const hamburger = document.getElementById('hamburger');
const navList = document.querySelector('.nav-list');
const courseCards = document.querySelectorAll('.course-card');
const navLinks = document.querySelectorAll('.nav-link');

function selectCourse(name, code) {
  selectedCourse = { name, code };

  courseCards.forEach(card =>
    card.classList.remove('selected-card-highlight')
  );

  selectButtons.forEach(btn => {
    btn.textContent = 'Select Course';
    btn.classList.remove('enrolled');
    btn.disabled = false;
  });

  const targetCard = document.querySelector(
    `.course-card[data-code="${code}"]`
  );

  if (targetCard) {
    targetCard.classList.add('selected-card-highlight');
  }

  const targetBtn = document.querySelector(
    `.btn-select[data-code="${code}"]`
  );

  if (targetBtn) {
    targetBtn.textContent = '✓ Enrolled';
    targetBtn.classList.add('enrolled');
    targetBtn.disabled = true;
  }

  bannerCourseName.textContent = name;
  selectedBanner.style.display = 'block';

  selectedTitle.textContent = name;
  selectedCode.textContent = `Course Code: ${code}`;
  selectedSection.style.display = 'block';

  selectedSection.scrollIntoView({
    behavior: 'smooth',
    block: 'center'
  });
}

function clearSelection() {
  selectedCourse = null;

  courseCards.forEach(card =>
    card.classList.remove('selected-card-highlight')
  );

  selectButtons.forEach(btn => {
    btn.textContent = 'Select Course';
    btn.classList.remove('enrolled');
    btn.disabled = false;
  });

  selectedBanner.style.display = 'none';
  selectedSection.style.display = 'none';
}

selectButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    const courseName = btn.getAttribute('data-course');
    const courseCode = btn.getAttribute('data-code');

    selectCourse(courseName, courseCode);
  });
});

bannerClose.addEventListener('click', () => {
  selectedBanner.style.display = 'none';
});

clearBtn.addEventListener('click', clearSelection);

hamburger.addEventListener('click', () => {
  navList.classList.toggle('open');
});

navLinks.forEach(link => {
  link.addEventListener('click', () => {
    navList.classList.remove('open');

    navLinks.forEach(l => l.classList.remove('active'));
    link.classList.add('active');
  });
});

const sections = document.querySelectorAll('section[id]');

function updateActiveNav() {
  const scrollY = window.scrollY + 100;

  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.offsetHeight;
    const sectionId = section.getAttribute('id');

    const matchingLink = document.querySelector(
      `.nav-link[href="#${sectionId}"]`
    );

    if (matchingLink) {
      if (
        scrollY >= sectionTop &&
        scrollY < sectionTop + sectionHeight
      ) {
        navLinks.forEach(l => l.classList.remove('active'));
        matchingLink.classList.add('active');
      }
    }
  });
}

window.addEventListener('scroll', updateActiveNav, {
  passive: true
});

const observer = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.animationPlayState = 'running';
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.1 }
);

courseCards.forEach(card => {
  card.style.animationPlayState = 'paused';
  observer.observe(card);
});

console.log('AcademiaHub Course Portal — Loaded ✓');
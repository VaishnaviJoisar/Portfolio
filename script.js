document.addEventListener('DOMContentLoaded', () => {
  // ==========================================
  // DYNAMIC IDE TAB SWITCHER
  // ==========================================
  const tabs = document.querySelectorAll('.ide-tab');
  const codeContent = document.getElementById('ide-code');

  const tabContents = {
    'bio.ts': `<span class="code-keyword">const</span> <span class="code-variable">developer</span> = {<br>
&nbsp;&nbsp;name: <span class="code-string">'Devangi Joshi'</span>,<br>
&nbsp;&nbsp;role: <span class="code-string">'Full Stack Engineer'</span>,<br>
&nbsp;&nbsp;focus: [<span class="code-string">'Distributed Systems'</span>, <span class="code-string">'UI Performance'</span>],<br>
&nbsp;&nbsp;philosophy: <span class="code-string">'Write plain code, test daily.'</span><br>
};`,
    'stack.json': `{<br>
&nbsp;&nbsp;<span class="code-property">"languages"</span>: [<span class="code-string">"TypeScript"</span>, <span class="code-string">"JavaScript"</span>, <span class="code-string">"Python"</span>, <span class="code-string">"Java"</span>, <span class="code-string">"HTML/CSS"</span>],<br>
&nbsp;&nbsp;<span class="code-property">"frameworks"</span>: [<span class="code-string">"React"</span>, <span class="code-string">"Node.js"</span>, <span class="code-string">"Next.js"</span>, <span class="code-string">"Express"</span>, <span class="code-string">"Django"</span>, <span class="code-string">"Tailwind"</span>],<br>
&nbsp;&nbsp;<span class="code-property">"infrastructure"</span>: [<span class="code-string">"Git"</span>, <span class="code-string">"Docker"</span>, <span class="code-string">"PostgreSQL"</span>, <span class="code-string">"MongoDB"</span>, <span class="code-string">"AWS"</span>]<br>
}`,
    'experience.yaml': `<span class="code-comment"># Current position</span><br>
<span class="code-property">current</span>:<br>
&nbsp;&nbsp;role: <span class="code-string">Full Stack Developer</span><br>
&nbsp;&nbsp;company: <span class="code-string">TechNova Solutions</span><br>
&nbsp;&nbsp;period: <span class="code-string">2023 - Present</span><br>
<br>
<span class="code-comment"># Previous position</span><br>
<span class="code-property">previous</span>:<br>
&nbsp;&nbsp;role: <span class="code-string">Frontend Developer Intern</span><br>
&nbsp;&nbsp;company: <span class="code-string">PixelCraft Studio</span><br>
&nbsp;&nbsp;period: <span class="code-string">2022 - 2023</span>`
  };

  if (tabs && codeContent) {
    tabs.forEach(tab => {
      tab.addEventListener('click', () => {
        // Remove active class from all tabs
        tabs.forEach(t => t.classList.remove('active'));
        
        // Add active class to clicked tab
        tab.classList.add('active');
        
        // Get the filename and swap the code content
        const file = tab.getAttribute('data-file');
        if (tabContents[file]) {
          codeContent.innerHTML = tabContents[file];
        }
      });
    });
  }

  // ==========================================
  // LIGHT/DARK THEME TOGGLE
  // ==========================================
  const themeToggle = document.getElementById('theme-toggle');
  
  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme');
      const next = current === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      localStorage.setItem('theme', next);
    });
  }

  // ==========================================
  // HEADER SCROLL EVENT
  // ==========================================
  const header = document.querySelector('header');
  const scrollThreshold = 40;

  function checkScroll() {
    if (window.scrollY > scrollThreshold) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', checkScroll);
  checkScroll(); // Initial check

  // ==========================================
  // MOBILE MENU (HAMBURGER)
  // ==========================================
  const hamburger = document.querySelector('.hamburger');
  const navMenu = document.querySelector('.nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
      const isOpen = navMenu.classList.contains('open');
      hamburger.classList.toggle('open');
      navMenu.classList.toggle('open');
      hamburger.setAttribute('aria-expanded', !isOpen);
    });

    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('open');
        navMenu.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // ==========================================
  // SCROLLSPY (ACTIVE NAV STATE ON SCROLL)
  // ==========================================
  const sections = document.querySelectorAll('section[id]');
  
  function scrollSpy() {
    const scrollPosition = window.scrollY + 100;

    sections.forEach(section => {
      const sectionHeight = section.offsetHeight;
      const sectionTop = section.offsetTop;
      const sectionId = section.getAttribute('id');
      const correspondingLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);

      if (correspondingLink) {
        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
          navLinks.forEach(link => link.classList.remove('active'));
          correspondingLink.classList.add('active');
        }
      }
    });
  }

  window.addEventListener('scroll', scrollSpy);
  scrollSpy(); // Initial check

  // ==========================================
  // BACK TO TOP BUTTON
  // ==========================================
  const backToTopBtn = document.querySelector('.back-to-top-btn');

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  // ==========================================
  // CONTACT FORM HANDLER
  // ==========================================
  const contactForm = document.getElementById('contact-form');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const message = document.getElementById('message').value.trim();

      if (!name || !email || !message) {
        alert('Please fill out all fields.');
        return;
      }

      const emailTo = 'yanshu.shingala@example.com';
      const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
      const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`);
      const mailtoUrl = `mailto:${emailTo}?subject=${subject}&body=${body}`;

      window.location.href = mailtoUrl;
    });
  }
});

document.addEventListener('DOMContentLoaded', () => {
  // ==========================================
  // DYNAMIC INTERACTIVE TERMINAL
  // ==========================================
  const terminalContent = document.getElementById('terminal-content');
  const actionButtons = document.querySelectorAll('.term-action-btn');

  const commands = {
    'cat about.txt': `Vaishnavi Joisar is a full stack developer focused on building solid software. Comfortable across frontend and backend, she focuses on writing maintainable code and shipping things that actually solve problems.`,
    'npm run dev': `> vaishnavi-joisar@3.0.0 dev
> vite

  VITE v4.3.9  ready in 118 ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
  ➜  press h to show help`,
    'git status': `On branch main
Your branch is up to date with 'origin/main'.

nothing to commit, working tree clean`,
    'clear': ``
  };

  function runTerminalCommand(commandText) {
    if (!terminalContent) return;

    // Handle clear immediately
    if (commandText === 'clear') {
      terminalContent.innerHTML = '';
      return;
    }

    // Disable all action buttons during typing animation
    actionButtons.forEach(btn => btn.disabled = true);

    // Create new line for prompt
    const promptLine = document.createElement('div');
    promptLine.innerHTML = `<span class="term-prompt">guest@vaishnavi-joisar:~$</span> <span class="term-command"></span>`;
    terminalContent.appendChild(promptLine);

    const commandSpan = promptLine.querySelector('.term-command');
    let charIndex = 0;

    function typeChar() {
      if (charIndex < commandText.length) {
        commandSpan.textContent += commandText.charAt(charIndex);
        charIndex++;
        setTimeout(typeChar, 30);
      } else {
        // Typing done, append result
        const outputLine = document.createElement('pre');
        outputLine.className = 'term-output';
        outputLine.textContent = commands[commandText] || 'Command not found.';
        terminalContent.appendChild(outputLine);

        // Scroll to the bottom of terminal
        terminalContent.scrollTop = terminalContent.scrollHeight;

        // Re-enable action buttons
        actionButtons.forEach(btn => btn.disabled = false);
      }
    }

    typeChar();
  }

  // Bind clicks to terminal action buttons
  if (actionButtons && terminalContent) {
    actionButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        const cmd = btn.getAttribute('data-cmd');
        if (cmd) {
          runTerminalCommand(cmd);
        }
      });
    });

    // Run initial intro message
    runTerminalCommand('cat about.txt');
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

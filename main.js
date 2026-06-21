// Tailwind config
tailwind.config = {
  theme: {
    extend: {
      colors: {
        navy: '#1E3840',
        navyLight: '#2A4255',
        gold: '#C9A96E',
        goldLight: '#D9BC8E',
        goldPale: '#EDD9B5',
        cream: '#F5F8E8',
        creamDark: '#EDE7DA',
        textDark: '#1A2530',
        textMid: '#4A5568',
        textLight: '#8A9BB0'
      },
      fontFamily: {
        serif: ['Playfair Display', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'display-xl': ['48px', { lineHeight: '1.15', fontWeight: '400' }],
        'display-lg': ['36px', { lineHeight: '1.2', fontWeight: '400' }],
        'display-md': ['28px', { lineHeight: '1.25', fontWeight: '400' }],
        'display-sm': ['22px', { lineHeight: '1.3', fontWeight: '400' }],
        'subtitle': ['18px', { lineHeight: '1.4', fontWeight: '400', fontStyle: 'italic' }],
        'label-caps': ['10px', { lineHeight: '1', fontWeight: '600', letterSpacing: '0.22em', textTransform: 'uppercase' }],
        'body': ['15px', { lineHeight: '1.7', fontWeight: '400' }],
        'body-sm': ['13px', { lineHeight: '1.65', fontWeight: '400' }],
        'caption': ['11px', { lineHeight: '1.6', fontWeight: '400', letterSpacing: '0.06em' }],
      },
      spacing: {
        xs: '4px',
        sm: '8px',
        md: '12px',
        lg: '16px',
        xl: '24px',
        '2xl': '32px',
        '3xl': '48px',
        '4xl': '64px'
      },
      borderRadius: {
        sm: '4px',
        md: '8px',
        lg: '12px',
        circle: '50%'
      }
    }
  }
};

// Mobile menu functions
let mobileMenu, menuIcon;

function toggleMobileMenu() {
  mobileMenu.classList.toggle('hidden');
  if (menuIcon.classList.contains('fa-bars')) {
    menuIcon.classList.remove('fa-bars');
    menuIcon.classList.add('fa-times');
  } else {
    menuIcon.classList.remove('fa-times');
    menuIcon.classList.add('fa-bars');
  }
}

function closeMobileMenu() {
  mobileMenu.classList.add('hidden');
  menuIcon.classList.remove('fa-times');
  menuIcon.classList.add('fa-bars');
}

document.addEventListener('DOMContentLoaded', function() {
  const mobileMenuToggle = document.getElementById('mobileMenuToggle');
  mobileMenu = document.getElementById('mobileMenu');
  menuIcon = document.getElementById('menuIcon');

  if (mobileMenuToggle) {
    mobileMenuToggle.addEventListener('click', toggleMobileMenu);
  }

  // Card animation observer
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.1 });

  const cards = document.querySelectorAll('.card-animated');
  cards.forEach(card => observer.observe(card));
});

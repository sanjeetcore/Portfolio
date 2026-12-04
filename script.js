
// =========================================
// 1. MOBILE MENU
// =========================================

const links = document.getElementById('links');

document.getElementById('menu').onclick = () => {
    links.classList.toggle('open');
};

links.querySelectorAll('a').forEach(a => {
    a.onclick = () => links.classList.remove('open');
});


// =========================================
// 2. DARK / LIGHT THEME
// =========================================

const themeBtn = document.getElementById('theme');

themeBtn.onclick = () => {
    const dark = document.documentElement.dataset.theme === 'dark';

    document.documentElement.dataset.theme = dark ? 'light' : 'dark';

    themeBtn.textContent = dark ? '🌙' : '☀️';
};


// =========================================
// 3. TYPING EFFECT
// =========================================

const roles = ['Web Developer', 'Java Learner', 'CSE Student'];

let r = 0, c = 0, del = false;

const t = document.getElementById('typing');

(function type() {

    const word = roles[r];

    t.textContent = word.slice(0, c);

    if (!del && c < word.length) {
        c++;
    }

    else if (!del) {
        del = true;
        return setTimeout(type, 1200);
    }

    else if (c > 0) {
        c--;
    }

    else {
        del = false;
        r = (r + 1) % roles.length;
    }

    setTimeout(type, del ? 50 : 100);

})();


// =========================================
// 4. SKILL BARS (ANIMATE WHEN VISIBLE)
// =========================================

const skills = [
    ['HTML / CSS', 80],
    ['JavaScript', 60],
    ['Java', 65],
    ['C++', 60],
    ['MySQL', 60],
    ['Git & GitHub', 60]
];

const bars = document.getElementById('bars');

bars.innerHTML = skills.map(s => `
    <div class="bar">
        <div>
            <span>${s[0]}</span>
            <span>${s[1]}%</span>
        </div>

        <div class="track">
            <div class="fill" data-w="${s[1]}"></div>
        </div>
    </div>
`).join('');

new IntersectionObserver((e, o) => {

    if (e[0].isIntersecting) {

        document.querySelectorAll('.fill').forEach(f => {
            f.style.width = f.dataset.w + '%';
        });

        o.disconnect();
    }

}).observe(bars);


// =========================================
// 5. CONTACT FORM VALIDATION
// =========================================

document.getElementById('form').onsubmit = e => {

    e.preventDefault();

    const n = name.value.trim(),
          m = email.value.trim(),
          x = text.value.trim(),
          out = msg;

    // Check empty fields
    if (!n || !m || !x) {
        out.style.color = '#dc2626';
        out.textContent = 'Please fill all fields.';
        return;
    }

    // Check email format
    if (!/^\S+@\S+\.\S+$/.test(m)) {
        out.style.color = '#dc2626';
        out.textContent = 'Enter a valid email.';
        return;
    }

    // Success message
    out.style.color = '#16a34a';

    out.textContent = 'Thanks ' + n + '! Your message has been recorded (demo).';

    e.target.reset();
};

/* ==========================================================================
   LOGIN AUTHENTICATION HANDLER
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('loginForm');
    const loginCard = document.getElementById('loginCard');
    const usernameInput = document.getElementById('username');
    const passwordInput = document.getElementById('password');
    const errorMessage = document.getElementById('errorMessage');
    const togglePassword = document.getElementById('togglePassword');

    if (togglePassword && passwordInput) {
        togglePassword.addEventListener('click', () => {
            const isPass = passwordInput.type === 'password';
            passwordInput.type = isPass ? 'text' : 'password';
        });
    }

    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            initAudio();

            const userVal = usernameInput.value.trim();
            const passVal = passwordInput.value.trim();

            if (userVal === 'admin' && passVal === 'admin') {
                playSound('success');
                loginCard.style.transform = 'scale(0.92) translateY(-20px)';
                loginCard.style.opacity = '0';
                
                setTimeout(() => {
                    window.location.href = 'map.html';
                }, 500);
            } else {
                playSound('error');
                loginCard.classList.remove('shake');
                void loginCard.offsetWidth;
                loginCard.classList.add('shake');
                errorMessage.style.display = 'block';
            }
        });
    }
});

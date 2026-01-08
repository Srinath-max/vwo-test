document.addEventListener('DOMContentLoaded',function(){
  // Tile demo alerts
  document.querySelectorAll('.tile-alert').forEach(function(btn){
    btn.addEventListener('click',function(e){
      var tile = e.target.closest('.tile');
      var title = tile?tile.querySelector('h4').innerText:'Demo';
      alert(title + ' — this is a demo action.');
    });
  });

  // Hero CTA navigates to signup page
  var hero = document.getElementById('hero-cta');
  if(hero){
    hero.addEventListener('click',function(){
      window.location.href = 'signup.html';
    });
  }

  // Allow quick horizontal scroll using arrow keys when focus is inside tiles
  var tiles = document.getElementById('tiles');
  if(tiles){
    window.addEventListener('keydown',function(e){
      if(e.key==='ArrowRight') tiles.scrollBy({left:280,behavior:'smooth'});
      if(e.key==='ArrowLeft') tiles.scrollBy({left:-280,behavior:'smooth'});
    });
  }
});
const signupBtn = document.getElementById("signup-btn");
const emailInput = document.getElementById("email");
const errorText = document.getElementById("error");

signupBtn.addEventListener("click", function () {
    const email = emailInput.value.trim();

    if (!email) {
        errorText.textContent = "Email is required";
        return;
    }

    if (!email.includes("@")) {
        errorText.textContent = "Please enter a valid email";
        return;
    }

    errorText.textContent = "";
    simulateSignup(email);
});

function simulateSignup(email) {
    signupBtn.textContent = "Creating account...";
    signupBtn.disabled = true;

    setTimeout(() => {
        alert("Account created successfully for " + email);
        signupBtn.textContent = "Create Account";
        signupBtn.disabled = false;
        emailInput.value = "";
    }, 1200);
}

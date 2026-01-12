function register(){
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  const role = document.getElementById("role").value;

  auth.createUserWithEmailAndPassword(email, password)
    .then(res => {
      db.collection("users").doc(res.user.uid)
        .set({email: email, role: role })
      logAction("register", email);
      alert("Registration successful!");
      window.location.href = "login.html";
    })
    .catch(err => alert(err.message));
}
function login(){
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  auth.signInWithEmailAndPassword(email, password)
    .then(res => {
      logAction("login", email);
      alert("Login successful!");
      window.location.href = "dashboard.html";
    })
    .catch(err => alert(err.message));
}
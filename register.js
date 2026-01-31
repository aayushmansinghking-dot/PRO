<script>
function generateID() {
  return "JP" + Math.floor(1000 + Math.random() * 9000);
}

document.getElementById("regForm").onsubmit = function(e) {
  e.preventDefault();

  const regID = generateID();
  alert("Registration Successful\nYour ID: " + regID);

  localStorage.setItem("regID", regID);
  location.href = "dashboard.html";
};
</script>
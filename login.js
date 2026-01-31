<script>
function login() {
  if(document.getElementById("rid").value !== "") {
    location.href = "dashboard.html";
  } else {
    alert("Invalid Login");
  }
}
</script>
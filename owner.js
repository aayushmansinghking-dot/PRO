<script>
function ownerLogin() {
  if(document.getElementById("opwd").value === "AMS") {
    location.href = "owner-panel.html";
  } else {
    alert("Access Denied");
  }
}
</script>
<script type="module">
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyB-e_jlc5bQHfoGZj75oHh-3Pf6YfP4dl4",
  authDomain: "jp-residency-7c40a.firebaseapp.com",
  databaseURL: "https://jp-residency-7c40a-default-rtdb.firebaseio.com",
  projectId: "jp-residency-7c40a",
  storageBucket: "jp-residency-7c40a.appspot.com",
  messagingSenderId: "509355957860",
  appId: "1:509355957860:web:16d21bc146d67a4362c971"
};

window.app = initializeApp(firebaseConfig);
window.db = getDatabase(app);
</script>
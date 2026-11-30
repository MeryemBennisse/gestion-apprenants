function afficherMessage() {
  document.getElementById("message").textContent =
    "Application prête à être utilisée !";
}
function rechercherApprenant() {
  const terme = document.getElementById("recherche").value.trim();
  document.getElementById("message").textContent =
    terme === ""
      ? "Veuillez saisir un nom à rechercher."
      : "Recherche de : " + terme;
}
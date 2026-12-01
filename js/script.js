function calculPrix() {
  var panier = document.getElementById("choixPanier");
  var qte = document.getElementById("qtePanier");
  var totalBox = document.getElementById("totalPrix");

  if (panier && qte) {
    var prix = Number(panier.options[panier.selectedIndex].getAttribute("data-prix"));
    var quantite = Number(qte.value);
    if (quantite < 1) {
      quantite = 1;
    }
    var total = prix * quantite;
    totalBox.textContent = total;
    return total;
  }
  return 0;
}

function getData(cle) {
  var data = localStorage.getItem(cle);
  if (data) {
    return JSON.parse(data);
  }
  return [];
}

function ajouterCommande(e) {
  e.preventDefault();

  var cmd = {
    nom: document.getElementById("nomClient").value,
    tel: document.getElementById("telClient").value,
    panier: document.getElementById("choixPanier").value,
    qte: document.getElementById("qtePanier").value,
    date: document.getElementById("dateLivraison").value,
    total: calculPrix()
  };

  var tab = getData("commandes");
  tab.push(cmd);
  localStorage.setItem("commandes", JSON.stringify(tab));

  document.getElementById("msgCommande").classList.remove("d-none");
  document.getElementById("formCommande").reset();
  calculPrix();
}

function ajouterMessage(e) {
  e.preventDefault();

  var msg = {
    nom: document.getElementById("nomContact").value,
    email: document.getElementById("emailContact").value,
    sujet: document.getElementById("sujetContact").value,
    message: document.getElementById("messageContact").value
  };

  var tab = getData("messages");
  tab.push(msg);
  localStorage.setItem("messages", JSON.stringify(tab));

  document.getElementById("msgContact").classList.remove("d-none");
  document.getElementById("formContact").reset();
}

function inscription(e) {
  e.preventDefault();

  var user = {
    nom: document.getElementById("inscNom").value,
    email: document.getElementById("inscEmail").value,
    pass: document.getElementById("inscPass").value
  };

  var users = getData("comptes");
  users.push(user);
  localStorage.setItem("comptes", JSON.stringify(users));

  document.getElementById("resultatInsc").innerHTML =
    '<div class="alert alert-success">Compte cree avec succes !</div>';
  document.getElementById("formInscription").reset();
}

function connexion(e) {
  e.preventDefault();

  var email = document.getElementById("loginEmail").value;
  var pass = document.getElementById("loginPass").value;
  var users = getData("comptes");
  var ok = false;

  for (var i = 0; i < users.length; i++) {
    if (users[i].email == email && users[i].pass == pass) {
      ok = true;
    }
  }

  if (ok) {
    document.getElementById("resultatLogin").innerHTML =
      '<div class="alert alert-success">Connexion reussie !</div>';
  } else {
    document.getElementById("resultatLogin").innerHTML =
      '<div class="alert alert-danger">Email ou mot de passe incorrect.</div>';
  }
}

function loginAdmin(e) {
  e.preventDefault();

  var u = document.getElementById("adminUser").value;
  var p = document.getElementById("adminPass").value;

  if (u == "admin" && p == "admin") {
    document.getElementById("boxLoginAdmin").classList.add("d-none");
    document.getElementById("contenuAdmin").classList.remove("d-none");
    afficherAdmin();
  } else {
    alert("Login ou mot de passe incorrect");
  }
}

function afficherAdmin() {
  var commandes = getData("commandes");
  var t1 = document.getElementById("listeCommandes");
  t1.innerHTML = "";

  for (var i = 0; i < commandes.length; i++) {
    t1.innerHTML +=
      "<tr><td>" + commandes[i].nom + "</td>" +
      "<td>" + commandes[i].tel + "</td>" +
      "<td>" + commandes[i].panier + "</td>" +
      "<td>" + commandes[i].qte + "</td>" +
      "<td>" + commandes[i].date + "</td>" +
      "<td>" + commandes[i].total + " DT</td></tr>";
  }

  var messages = getData("messages");
  var t2 = document.getElementById("listeMessages");
  t2.innerHTML = "";

  for (var j = 0; j < messages.length; j++) {
    t2.innerHTML +=
      "<tr><td>" + messages[j].nom + "</td>" +
      "<td>" + messages[j].email + "</td>" +
      "<td>" + messages[j].sujet + "</td>" +
      "<td>" + messages[j].message + "</td></tr>";
  }
}

function supprimerTout() {
  localStorage.removeItem("commandes");
  localStorage.removeItem("messages");
  afficherAdmin();
}

var f1 = document.getElementById("formCommande");
if (f1) {
  calculPrix();
  f1.addEventListener("submit", ajouterCommande);
}

var f2 = document.getElementById("formContact");
if (f2) {
  f2.addEventListener("submit", ajouterMessage);
}

var f3 = document.getElementById("formInscription");
if (f3) {
  f3.addEventListener("submit", inscription);
}

var f4 = document.getElementById("formLogin");
if (f4) {
  f4.addEventListener("submit", connexion);
}

var f5 = document.getElementById("formAdmin");
if (f5) {
  f5.addEventListener("submit", loginAdmin);
}
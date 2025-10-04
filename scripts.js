//Récuperation de la taille et du poids
const taille = document.getElementById("size")

const poids = document.getElementById("weight")
//Création des reg exp pour la validation
let regTaille = new RegExp("^[0-9]+$")
let regPoids = new RegExp("^[0-9]+$")

const taillePoidsErreur=document.getElementById("errorTP")



const formulaire = document.querySelector("form")

let element = document.createElement("div")
let corps = document.querySelector("body")
corps.appendChild(element)

//fonction pour l'imc et ses catégories
function categorie(IMC) {
        
    if (IMC < 18.5) {
        return "poids insuffisant";
        
    }
    else if (IMC >= 18.5 && IMC < 25){
        return"Pois normal";
    }
    else if (IMC >= 25 && IMC < 30) {
        return "Léger exces de poids";
    }
    else if (IMC >= 30 && IMC < 35) {
        return "Obésite classe 1";
    }
    else if (IMC >= 35 && IMC < 40) {
        return "Obbésitéclasse 2";
    }
    else {
        return "Obésite claase 3";
    }
    }


formulaire.addEventListener("submit", (event) => {
    event.preventDefault();
    taillePoidsErreur.textContent = ""
    
    if (!regTaille.test(taille.value) || !regPoids.test(poids.value) || taille.value==="" || poids.value==="") {
        taillePoidsErreur.textContent = "Veuillez remplir tous les champs et respectez le format nombre"
        
    }
    else {
        let newTaille= parseFloat(taille.value/100)
        let IMC = parseFloat((poids.value / (newTaille * newTaille)))
        console.log(IMC)

        let resultat = categorie(IMC)
        let affiche = "IMC : " + IMC.toFixed(2) + " dans une catégorie de "   + resultat
        console.log(affiche)

        let tableau = `
              <p>Votre IMC est ${IMC.toFixed(2)} et vous etes en ${resultat}</p>
              <h3>Voici les différentes catégorisation</h3>
              <table>
                  <tr>
                     <th>IMC</th>
                     <th>Signification</th>
                     <th>Risque de maladie</th>
                  </tr>
                  <tr>
                     <td>18.5</td>
                     <td>Poids insuffisant</td>
                     <td>Accru</td>
                  </tr>

                   <tr>
                     <td>18.5 à 25</td>
                     <td>Poids normal</td>
                     <td>Moindre</td>
                  </tr>

                   <tr>
                     <td>25 à 30</td>
                     <td>Léger exces de poids</td>
                     <td>Accrue</td>
                  </tr>

                   <tr>
                     <td>30 à 35</td>
                     <td>Obésité de classe I</td>
                     <td>Elevé</td>
                  </tr>

                   <tr>
                     <td>35 à 40</td>
                     <td>Obésité de classe II</td>
                     <td>Très élevé</td>
                  </tr>

                   <tr>
                     <td> > 40</td>
                     <td>Obésité de classe III</td>
                     <td>Extrèmement élevé</td>
                  </tr>

              </table>

              

        `
        element.innerHTML = tableau
        element.classList.add("recap")
        
        
        
        
        
      
         //Utilisation de json pour la sauvegarde et recuperation
        let Historique = JSON.parse(localStorage.getItem("Historique") || "[]");
        console.log('Historique au demarage : ', Historique)
        
        Historique.push(affiche);
        localStorage.setItem("Historique", JSON.stringify(Historique));
        

        let newelement = document.createElement("div")
        corps.appendChild(newelement)
        newelement.classList.add("archive")
        /*let dive = document.getElementById("archive")*/
        newelement.innerHTML = "<h3>Historique</h3>"
        let liste = document.createElement("ul");
        newelement.appendChild(liste)

        //boucle for pour gerer l'ajout des données dans l'historique
        
        for (let i = 0; i < Historique.length; i++){
            let puce = document.createElement("li")
            puce.textContent = Historique[i]
            puce.classList.add("classeLi")
            //cration du boutton supprimer
            let clique = document.createElement("button")
            clique.textContent = "supprimer"
            clique.classList.add("efface")
            clique.addEventListener("click", () => {
                Historique.splice(i, 1);
                localStorage.setItem("Historique", JSON.stringify(Historique));
                puce.remove();
            })
            puce.appendChild(clique);
            liste.appendChild(puce);
            /*Historique.push(puce)*/
        }     
        
       
        

        
    }
    
    
})


















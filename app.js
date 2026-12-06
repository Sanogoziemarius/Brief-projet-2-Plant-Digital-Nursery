/*je récupère les éléments de mon html grâce  a leur classe*/
const image = document.querySelector(".dimensiondemonimage1 img"); 
const titre = document.querySelector(".tailledutexteP"); 
const description = document.querySelector(".tailleparagraphe"); 

/*déclaration du tableau qui va contenir les images et textes qui doivent s'afficher a l'accueil*/
const etapes = [
 {image:"image/choix des semence.png", titre: "Choix des semences", texte:"Le choix des semences est la première étape pour réussir une culture de laitue. Privilégiez des semences de qualité, adaptées aux conditions locales et à la période de culture."},
 { image: "image/préparation.png", titre: "Préparation du site", texte: "La préparation du site pour une pépinière de laitue consiste à choisir un endroit bien drainé, à nettoyer le sol et à préparer un lit de semis fin. Un bon site favorise une levée rapide et des plants en bonne santé."},
 {image: "image/semis.png", titre: "Semis", texte: "Le semis consiste à déposer les graines de laitue dans un lit de semis préalablement préparé. Il faut répartir les graines de manière régulière, les recouvrir légèrement d'une fine couche de terreau"},
 {image:"image/entretien.png", titre:"Entretien après levée", texte:"Après la levée, les jeunes plants de laitue nécessitent un entretien régulier pour assurer leur bon développement. Il faut maintenir une humidité suffisante, éliminer les mauvaises herbes et surveiller l'état sanitaire des plantules"},
 { image:"image/traitement.png", titre:"Traitement", texte:"Le traitement phytosanitaire vise à protéger les jeunes plants de laitue contre les maladies et les ravageurs. Il intervient lorsque des problèmes sanitaires sont identifiés dans la pépinière"},
 {image: "image/endurcissement.png", titre:"Endurcissement", texte:"L’endurcissement consiste à habituer progressivement les jeunes plants aux conditions extérieures avant leur repiquage. Réduisez progressivement l’ombrage et augmentez leur exposition à la lumière du soleil"},
 {image: "image/repiquage.png",titre:"Répiquage", texte:"Le repiquage consiste à transférer les jeunes plants de laitue, après leur endurcissement, de la pépinière vers leur emplacement définitif. Cette opération permet de leur offrir suffisamment d'espace pour se développer."}
];

/*Création d'un compteur et initialisation, ici le compteur va compter les index du tableau. 
elle va afficher les éléments de l'index correspondant*/

let numero = 0;

/*Fonction pour afficher les éléments du compteur */

function afficher(n) {
    image.src = etapes[n].image;
    titre.textContent = etapes[n].titre;
    description.textContent = etapes[n].texte;
    
}

/*Fonction pour passer a l'élément suivant du tableau */
function suivant(){
    numero = numero + 1;
    if (numero === etapes.length){
        numero = 0;
    }
    afficher (numero);
}

/*le premier élément que je dois afficher quand j'entre sur la page */

afficher(0);

/*L'animation doit être en boucle donc je met en place le temps que chaque animation fera avant de laisser
la place a la suivant */

setInterval(suivant, 10000);
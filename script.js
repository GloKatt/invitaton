/* =====================================================
   RÉCUPÉRER TOUTES LES PHOTOS
   ===================================================== */

/*
    querySelectorAll(".slide")

    signifie :

    "Cherche tous les éléments qui possèdent
    la classe slide."

    Le résultat sera :

    photo1
    photo2
    photo3
    photo4
    photo5
*/

const slides = document.querySelectorAll(".slide");


/* =====================================================
   POSITION DE LA PHOTO ACTUELLE
   ===================================================== */

/*
    On commence avec la première photo.

    Attention :

    JavaScript commence à compter à 0.

    0 = photo1
    1 = photo2
    2 = photo3
    3 = photo4
    4 = photo5
*/

let slideActuelle = 0;


/* =====================================================
   FONCTION POUR CHANGER DE PHOTO
   ===================================================== */

function changerPhoto() {

    /*
        On enlève "active" de la photo actuelle.

        Elle va donc devenir invisible.
    */

    slides[slideActuelle].classList.remove("active");


    /*
        On passe à la photo suivante.
    */

    slideActuelle++;


    /*
        Si nous sommes arrivés à la fin
        des photos...

        Exemple :

        photo1 → photo2
        photo2 → photo3
        photo3 → photo4
        photo4 → photo5
        photo5 → ????

        On revient à photo1.
    */

    if (slideActuelle >= slides.length) {

        slideActuelle = 0;

    }


    /*
        On ajoute "active" à la nouvelle photo.

        Elle devient donc visible.
    */

    slides[slideActuelle].classList.add("active");
}


/* =====================================================
   CHANGER AUTOMATIQUEMENT DE PHOTO
   ===================================================== */

/*
    setInterval() permet de répéter
    une fonction régulièrement.

    Ici :

    4000 = 4000 millisecondes
         = 4 secondes

    Donc toutes les 4 secondes,
    changerPhoto() sera exécutée.
*/

setInterval(changerPhoto, 4000);
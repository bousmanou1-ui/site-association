/*
  ACTUALITÉS DE L'AFIPH
  1. Si l'actualité a une photo, mettez-la dans ce dossier « actualites » (moins de 500 Ko).
  2. Ajoutez un bloc entre les crochets [ ], sur le modèle :
     {
       date: "2027-01-15",
       titre: "Titre en français",
       title: "Title in English",
       texte: "Texte en français. Pour aller à la ligne, écrivez \n.",
       text: "Text in English.",
       photo: "nom-de-la-photo.jpg"
     },
     date : année-mois-jour. Les actualités s'affichent de la plus récente à la plus ancienne.
     title, text et photo : facultatifs (sans traduction, le texte français s'affiche aussi en anglais).
  Chaque bloc finit par une virgule, et les guillemets doivent être fermés.
*/
window.ACTUALITES = [
  {
    date: "2026-12-21",
    titre: "L'AFIPH lance son site Internet",
    title: "AFIPH launches its website",
    texte: "L'Association pour la formation et l'insertion des personnes handicapées (AFIPH) a désormais son site Internet, en français et en anglais.\n\nVous y découvrirez notre mission, les personnes que nous accompagnons, notre parcours de la formation à l'emploi et l'avancement de notre projet de centre de formation aux métiers. Le site a été pensé pour être accessible à tous : texte très lisible, couleurs contrastées et taille du texte réglable.\n\nDans les prochains mois, nous y publierons nos actualités, les photos de nos formations et ateliers, ainsi que la présentation de notre équipe et de nos partenaires.\n\nBailleurs de fonds, entreprises, artisans, bénévoles, familles : écrivez-nous pour soutenir nos actions ou pour nous orienter une personne qui pourrait en bénéficier.",
    text: "The Association for the Training and Inclusion of People with Disabilities (AFIPH) now has its own website, in French and English.\n\nThere you will find our mission, the people we support, our pathway from training to employment, and the progress of our vocational training centre project. The site was designed to be accessible to everyone: highly legible text, strong colour contrast and adjustable text size.\n\nIn the coming months, we will publish our news, photos of our training sessions and workshops, and introduce our team and our partners.\n\nDonors, companies, craftspeople, volunteers, families: write to us to support our work or to refer someone who could benefit from it."
  },
];

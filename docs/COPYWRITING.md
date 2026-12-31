# Copywriting source

Le copywriting fourni pour le projet est reproduit ci-dessous sans modification.
Il constitue la référence éditoriale du site ; les textes sont transcrits dans `src/content/`.

## Correspondance copywriting → composants

| Section (copywriting) | Composant | Contenu |
| --- | --- | --- |
| 01. Hero | `components/sections/Hero.tsx` | `content/hero.ts` → `heroCopy` |
| 02. Introduction — Qui sommes-nous ? | `Sections.tsx` → `Intro` | `content/hero.ts` → `introCopy` |
| — Bandeau de crédibilité (qualitatif, sans chiffre) | `Sections.tsx` → `Credibility` | `content/hero.ts` → `credibilityCopy` |
| 03. Nos activités (A. A Immobilier, B. Véhicules) | `Activities.tsx` → `Activities`, `Immobilier`, `Automobile` | `content/activities.ts` |
| 04. Pourquoi nous contacter ? | `Sections.tsx` → `WhyUs` | `content/about.ts` → `whyCopy` |
| 05. Comment ça fonctionne ? | `Activities.tsx` → `Process` | `content/about.ts` → `processCopy` |
| 06. L'univers personnel | `Sections.tsx` → `About` | `content/about.ts` → `aboutCopy` |
| 07. Preuves sociales | `Sections.tsx` → `Testimonials` | `content/sections.ts` → `testimonialsCopy` |
| 08. FAQ | `Conversion.tsx` → `Faq` | `content/sections.ts` → `faqCopy` |
| 09. Appel à l'action final | `Conversion.tsx` → `FinalCta` | `content/sections.ts` → `finalCtaCopy` |
| 10. Footer | `components/layout/Footer.tsx` | `content/sections.ts` → `footerCopy` |

Adaptations de présentation (sens et intention commerciale conservés) :

- Les boutons `[Découvrir A Immobilier]` et `[Découvrir les véhicules]` ouvrent le formulaire
  « Faire une demande » pré-rempli pour le domaine concerné (services, marques, message WhatsApp).
- Les boutons WhatsApp ouvrent `https://wa.me/22677502917` avec un message prérempli adapté au domaine
  (immobilier, automobile, collaboration) — voir `src/lib/whatsapp.ts`.
- L'emplacement `[Emplacement des témoignages clients authentiques]` est rendu comme un état « à venir »
  tant qu'aucun témoignage validé n'est fourni (`testimonialsCopy.items`).
- Les descriptions courtes des trois étapes « Recherche · Sélection · Commande » reprennent les
  formulations du copywriting (« un modèle en tête », « selon les possibilités disponibles »,
  « sans avoir à gérer seul toutes les démarches »).

---


```markdown
# AÏCHA LA BATTANTE
### Votre confiance, notre engagement. Vos projets, notre priorité.

## 01. HERO SECTION

**De la vision aux opportunités, donnons vie à vos projets.**

Bienvenue dans l'univers d'Aïcha la Battante.

Entre immobilier et automobile, découvrez des services pensés pour vous rapprocher de vos projets, faciliter vos démarches et vous permettre d'accéder à de nouvelles opportunités.

Une personnalité engagée, plusieurs domaines d'activité, un seul espace pour découvrir l'essentiel et passer à l'action.

**[Découvrir nos activités]**

**[Nous contacter sur WhatsApp]**

*Burkina Faso | Des services accessibles, où que vous soyez.*

---

## 02. SECTION INTRODUCTION – QUI SOMMES-NOUS ?

### Une vision. Plusieurs activités. Une même ambition : vous accompagner.

Vous recherchez un logement adapté à vos besoins ? Vous souhaitez acquérir un véhicule importé de Chine ? Vous voulez simplement découvrir les différentes activités et opportunités proposées par Aïcha la Battante ?

Vous êtes au bon endroit.

Connue pour son parcours, son dynamisme et sa proximité avec sa communauté, Aïcha la Battante développe également des activités entrepreneuriales dans plusieurs domaines.

À travers cet espace, elle vous permet de découvrir ses services, de mieux comprendre ses offres et d'entrer directement en contact avec son équipe pour concrétiser vos projets.

**Parce qu'une bonne opportunité commence par une information claire et un interlocuteur accessible.**

---

## 03. SECTION NOS ACTIVITÉS

### Deux domaines d'activité. Des possibilités concrètes pour vos projets.

Découvrez les activités proposées et accédez directement au service qui correspond à votre besoin.

### A. A IMMOBILIER

**Votre prochain logement commence ici.**

Trouver un logement ne devrait pas être un parcours compliqué.

Que vous recherchiez une résidence meublée pour votre séjour ou un bien immobilier en location, A Immobilier vous accompagne dans votre recherche.

Découvrez les possibilités disponibles et échangez directement avec notre équipe pour obtenir les informations nécessaires à votre projet.

**Nos services :**

- Location de biens immobiliers.
- Résidences meublées.
- Informations et accompagnement pour vos demandes de réservation.

**[Découvrir A Immobilier]**

**[Demander une disponibilité]**

### B. IMPORTATION ET VENTE DE VÉHICULES

**Le véhicule que vous recherchez, une démarche simplifiée pour l'obtenir.**

Vous avez un modèle de véhicule en tête ? Vous souhaitez acquérir une voiture importée de Chine sans avoir à gérer seul toutes les démarches ?

Découvrez notre activité de vente et de commande de véhicules importés.

Des modèles de différentes marques sont proposés selon les possibilités disponibles, notamment :

- Jetour
- Changan
- BYD
- Et d'autres marques selon les demandes.

Que vous ayez déjà identifié votre modèle ou que vous souhaitiez être orienté dans votre choix, prenez contact avec notre équipe pour discuter de votre projet.

**[Découvrir les véhicules]**

**[Commander un véhicule sur WhatsApp]**

---

## 04. SECTION POURQUOI NOUS CONTACTER ?

### Au-delà d'un service, une relation fondée sur la confiance.

Faire appel à un service, c'est aussi choisir les personnes auxquelles on confie son projet.

Notre approche repose sur des principes simples :

**01. Une communication directe**

Accédez facilement à nos services et contactez-nous directement pour obtenir les renseignements dont vous avez besoin.

**02. Des informations adaptées à votre projet**

Chaque demande est différente. Nous prenons le temps de comprendre votre besoin afin de vous orienter vers les possibilités adaptées.

**03. Un accompagnement accessible**

De votre première prise de contact jusqu'aux prochaines étapes de votre projet, notre équipe reste votre interlocuteur.

**04. Une relation transparente**

Nous privilégions des échanges clairs concernant les disponibilités, les conditions et les démarches liées à votre demande.

---

## 05. SECTION COMMENT ÇA FONCTIONNE ?

### Votre projet mérite un parcours simple.

**01. Découvrez nos services**

Explorez nos activités immobilières et automobiles pour identifier le service qui correspond à votre besoin.

**02. Exprimez votre besoin**

Contactez-nous directement sur WhatsApp et expliquez-nous votre projet.

**03. Recevez les informations nécessaires**

Notre équipe échange avec vous pour vous renseigner sur les possibilités, les disponibilités et les conditions applicables.

**04. Avancez dans votre projet**

Une fois les modalités convenues, vous pouvez poursuivre les démarches correspondant à votre demande.

**[Parler de mon projet]**

---

## 06. SECTION AÏCHA LA BATTANTE – L'UNIVERS PERSONNEL

### Derrière le nom, une histoire. Derrière la notoriété, une ambition entrepreneuriale.

Aïcha la Battante est bien plus qu'un nom connu sur les réseaux sociaux.

Son parcours, de vendeuse ambulante à créatrice de contenu suivie par une importante communauté, témoigne d'une trajectoire construite autour de la persévérance, de l'initiative et de la détermination.

À travers ses prises de parole, ses initiatives et ses activités entrepreneuriales, elle développe un univers qui associe proximité, ambition et opportunités.

Aujourd'hui, cette dynamique se prolonge à travers différentes activités professionnelles, notamment dans l'immobilier et l'automobile.

Cet espace est une nouvelle manière de vous les faire découvrir, de vous présenter les services proposés et de faciliter vos échanges avec son équipe.

**[Découvrir son univers]**

---

## 07. SECTION PREUVES SOCIALES

### Une communauté importante. Une relation qui va au-delà des réseaux sociaux.

La confiance se construit dans la durée, à travers les échanges, les expériences et les engagements tenus.

Retrouvez ici les témoignages de personnes ayant déjà sollicité nos services.

**[Emplacement des témoignages clients authentiques]**

*Les témoignages présentés concernent des expériences réelles et sont publiés avec l'accord des personnes concernées.*

---

## 08. SECTION FAQ

### Vous avez des questions ? Voici quelques réponses.

**Comment contacter Aïcha la Battante pour une demande immobilière ?**

Vous pouvez nous contacter directement sur WhatsApp en précisant votre besoin : location, résidence meublée ou demande d'informations sur un bien.

**Comment obtenir des informations sur les véhicules disponibles ?**

Contactez notre équipe sur WhatsApp pour connaître les modèles proposés et les possibilités de commande.

**Est-il possible de demander un véhicule qui ne figure pas dans les publications ?**

Vous pouvez nous communiquer la marque, le modèle et les caractéristiques du véhicule recherché. Notre équipe pourra étudier votre demande et vous renseigner sur les possibilités.

**Les services sont-ils accessibles uniquement au Burkina Faso ?**

Les demandes peuvent être effectuées à distance. Les modalités de chaque service, notamment les conditions de location ou d'acquisition d'un véhicule, sont communiquées selon votre situation.

**Comment obtenir des informations sur une réservation immobilière ?**

Contactez-nous directement en indiquant le type de logement recherché et les informations utiles concernant votre séjour.

**Comment collaborer avec Aïcha la Battante ?**

Pour toute demande de partenariat, de collaboration professionnelle ou de communication, contactez-nous directement par WhatsApp.

---

## 09. SECTION CTA FINAL

### Votre prochain projet pourrait commencer par une simple conversation.

Un logement à trouver ? Un véhicule à commander ? Une question sur nos activités ? Une proposition de collaboration ?

Ne restez pas sans réponse.

Présentez-nous votre besoin. Notre équipe sera disponible pour échanger avec vous et vous orienter vers les prochaines étapes.

**[Nous contacter sur WhatsApp]**

*Un premier échange pour mieux comprendre votre projet.*

---

## 10. FOOTER

**AÏCHA LA BATTANTE**

Une personnalité. Des activités. Des opportunités.

Explorez nos univers :

- A Immobilier
- Importation et vente de véhicules
- À propos d'Aïcha
- Contact

**Retrouvez-nous sur les réseaux sociaux :**

- TikTok
- Facebook

**Contact professionnel :**

WhatsApp : +226 77 50 29 17

© 2026 Aïcha la Battante. Tous droits réservés.

*Les informations relatives aux biens immobiliers, aux véhicules et aux disponibilités sont communiquées selon les offres en cours. Toute demande fait l'objet d'une confirmation préalable.*```

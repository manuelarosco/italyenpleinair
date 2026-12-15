# IEPA — Italy _En Plein Air_

---

### Web Communication Exam — Project & Technical Presentation

**Author:** Manuela Rosco
**Live site:** [IEPA — Italy En Plein Air](https://manuelarosco.github.io/italyenpleinair/)

--- 

## Project Overview

A website for **IEPA**, an imaginary community of artists united by their passion for _en plein air_ painting. 
- **Goal:** Showing IEPA philosophy and artworks, the website invites visitors to support the project by becoming a member of this community.
- Inspired by Daniela Protopapa, a painter based in Milan.

<div align="center">
  <img src="pitch-deck/images/group-enpleinair.jpg" alt="Artists painting en plein air" width="55%">
</div>

---

## Visual Identity
  Minimalistic style, inspired by Art Museums websites ([The National Gallery](https://www.nationalgallery.org.uk/), [Tate](https://www.tate.org.uk/visit/tate-britain)).
- **Main shades:** Pure white (`#ffffff`), black (`#000000`) and dark cyan (`#15353a`) to nicely frame writings and artworks;
- **Secondary shades:** Deep, muted teal (`#296a74`) and warm gray (`#a6a4a4`).
  
<div align="center">
  <img src="pitch-deck/images/color-palette.jpeg" alt="IEPA color palette" width="14%">
</div>

- **Fonts:** **The Seasons** (logo, titles, nav-items, buttons and labels), **Season Sans** for everything else. 

---

## Website Architecture

The website is built as a **single-page layout** with anchor navigation.

- Continuous section-based navigation;
- Navbar, footer and clear section hierarchy.

_<p align="center"> Homepage · Who We Are · Discover: The Seasons, The Cities · Connect with Us </p>_

---

## Design & Responsiveness

The layout is fully responsive without writing custom media queries.

- **Bootstrap's Flexbox-based grid:** (`container`,`row`,`col-*`) to adapt to different screen sizes;
- Used **Bootstrap 5 Flexbox utilities** (`d-flex`, `order-*`, `align-items-center`,`justify-content-center`,`justify-content-between`) to align and distribute elements;
- **Native CSS responsive functions:** (`clamp()`) to create adaptive typography without relying on predefined breakpoint rules.

| Desktop Layout | Mobile Layout |
| :---: | :---: |
| <img src="pitch-deck/images/desktop-view.png" alt="Desktop layout view" width="100%" /> | <img src="pitch-deck/images/mobile-view.jpg" alt="Mobile layout view" width="60%" /> |

---

## JavaScript for User Interactivity


- **Light / Dark Theme Toggle:** A navbar button allowing users to switch between light and dark themes. The selected preference is stored in a cookie for 365 days and persists across visits.

<div align="center">
  <img src="pitch-deck/images/js-lightanddark.png" alt="JavaScript light-dark theme" width="30%">
</div>

- **Interactive Homepage Video:** The homepage background image is replaced by a looping video when users hover over the section with a mouse or tap it on mobile devices.

<div align="center">
  <img src="pitch-deck/images/js-homepagevideo.png" alt="JavaScript homepage video" width="55%">
</div>


- **Dynamic Membership Form:** Reacts to the user's membership selection (Newsletter or Participant Membership), enabling or disabling the relevant form fields accordingly.

<div align="center">
  <img src="pitch-deck/images/js-form.png" alt="JavaScript form" width="55%">
</div>

---

## Call-to-Action Design

- **Bootstrap Interactive Components:** Used Bootstrap's built-in JS components to implement interactive and call-to-action features such as:
  - Membership confirmation modal (`data-bs-toggle="modal"`), image carousels (`carousel slide`,`data-bs-slide`) and the responsive collapsible navigation bar (`data-bs-toggle="collapse"`).

- **Internal Navigation Links**: Used anchor links to navigate to the sub-sections of the _Discover_ section (_The Seasons_, _The Cities_)

- **Social Media Integration:** Included links to IEPA's Instagram, Facebook and YouTube profiles to encourage visitors to explore the community's activities and artworks.

---

## Future Improvements

- **Language**: Italian language version for local accessibility;
- **Online Art Shop:** A dedicated space to showcase and sell artworks produced by IEPA members;
- **Interactive Events Calendar:** To allow visitors to discover upcoming gatherings, workshops and artistic experiences.

---

## Lessons Learnt

- **Project File Organisation:** Keeping a well-organised repository with clear folder structures and descriptive file names makes page building easier and more efficient.

<div align="center">
  <img src="pitch-deck/images/repository-structure.png" alt="Repository structure" width="27%">
</div>
  
- **Early Bug Detection:** Identifying layout and styling issues early reduces debugging time and avoids major fixes later;
- **User-friendly Navigation:** A clear and intuitive navigation structure improves users' browsing experience.

---

## Reference Sources & Adapted Patterns

- **Lectures:** Course examples adapted to IEPA
- **Navbar & Footer:** [4T](https://www.4tsrl.it/) (navbar & footer layouts)
- **JS & CSS Dark Mode:** part of the JS and the CSS used in [Learn Web 82-bootstrap](https://github.com/ale66/learn-web/tree/main/82-bootstrap) ("seasons-script", "seasonal-styles")
- **Carousel & Form:** [Bootstrap Carousel](https://getbootstrap.com/docs/5.3/components/carousel/), [Bootstrap Form](https://getbootstrap.com/docs/5.3/forms/overview/)
- **Media & Fonts:** [Bootstrap Icons](https://icons.getbootstrap.com/), [The Seasons Font](https://fontsdownload.co/the-seasons-font/), videos and photos taken by me and Daniela Protopapa

*All external patterns were reviewed, tested, and adapted to IEPA.*

---

## AI Fair Use & Active Learning

- **AI Role:** Error debugging and proofreading ([Interpreting W3C feedback](https://chatgpt.com/share/6b1ec536-d688-83eb-b5fe-001c554a34f9), [Fixing issue with carousel](https://chatgpt.com/share/6b1feb5f-ec78-83ed-92ae-11c854d990c8));

- **Authorship:** Design choices, adaptations, and final code owned and verified by me.

---

<h2 align="center">Thank you for your attention!</h2>
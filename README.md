# FAQ Accordion Card

![Design Preview](./images/Desktop-Preview.png)

<div align="center">

  <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5" />
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3" />
  <img src="https://img.shields.io/badge/SASS-CC6699?style=for-the-badge&logo=sass&logoColor=white" alt="SASS" />
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript" />

  <br />

<a href="https://albertbabaiani.github.io/faq-accordion/">
  <img src="https://img.shields.io/badge/View_Live-2496ED?style=for-the-badge&logo=google-chrome&logoColor=white" alt="View Live" />

[![Design File](https://img.shields.io/badge/Design_File-Figma-black?style=for-the-badge&logo=figma&logoColor=white)](https://www.figma.com/file/y6X4WrAaas1Hl8ETG45b99/faq-accordion-card?node-id=0%3A1&t=DPYx5wc7i17vxaWx-0)
</a>

</div>

<br />

## 📖 About The Project

This is a solution to the **FAQ Accordion Card challenge**. The goal was to build a responsive, interactive FAQ component that matches the provided design as closely as possible.

The challenge highlights the ability to handle complex layout positioning (specifically the floating box illustration) and interactive state management using vanilla JavaScript.

### 🎯 Key Features

- **Accordion Logic:** Users can open one question at a time; clicking a new question automatically closes the previous one.
- **Responsive Art Direction:** Utilizes the HTML `<picture>` element to serve different illustrations for mobile and desktop viewports.
- **Interactive States:** Hover effects on questions and smooth transitions for the accordion expansion.
- **Floating Elements:** Complex positioning of the box illustration breaking out of the container bounds on desktop.

---

## 🛠️ Built With

The project was built using a **Mobile-First** approach to ensure performance and layout stability on smaller devices before scaling up to desktop.

- **Semantic HTML5** - For structure and accessibility.
- **SCSS (Sass)** - Used for nested rules, variables, and cleaner style management.
- **Flexbox & Grid** - For layout architecture.
- **Vanilla JavaScript** - For DOM manipulation and event listeners.

---

## 📱 Mobile-First & Responsive Design

This project follows a strict **Mobile-First Workflow**. Styling begins with the mobile layout as the default, and media queries (`min-width: 1100px`) are added to adjust the layout for larger screens.

**Why this approach?**

1.  **Performance:** Mobile devices load the minimum CSS required.
2.  **Complexity Management:** It is easier to add complexity (like the grid layout and floating box) as screen real estate increases, rather than trying to remove it for mobile.

### The Responsive Breakpoint

The layout shifts significantly at `1100px`:

- **Mobile:** Single column, stacked layout with the image on top.
- **Desktop:** 2-column CSS Grid layout with the image on the left and content on the right.

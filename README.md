# Responsive Pricing Toggle Component

A modern and responsive pricing section built with **HTML**, **CSS**,
and **JavaScript**.\
This component allows users to switch between **Annual** and **Monthly**
pricing plans using a smooth toggle switch. The layout automatically
adapts to all screen sizes, offering a clean and user-friendly design.

------------------------------------------------------------------------

## 🚀 Features

-   Toggle between **Monthly** and **Annual** pricing.
-   Fully **responsive** for desktop, tablet, and mobile.
-   Smooth toggle animation using pure CSS.
-   Clean and modern UI design.
-   Easy to customize pricing, fonts, and styling.

------------------------------------------------------------------------

## 📁 Project Structure

    project-folder/
    │── index.html
    │── css/
    │     └── style.css
    │── js/
    │     └── main.js
    └── README.md

------------------------------------------------------------------------

## 🧩 How It Works

### **1. Toggle Switch (JavaScript)**

The switch detects when it is turned ON/OFF and updates the prices:

``` js
var swichtoggle = document.getElementById("swichtoggle");

var basicprice = document.getElementById("basicprice");
var proprice = document.getElementById("proprice");
var masterprice = document.getElementById("masterprice");

swichtoggle.addEventListener("change", () => {
  if (swichtoggle.checked) {
    basicprice.textContent = "$19.99";
    proprice.textContent = "$24.99";
    masterprice.textContent = "$49.99";
  } else {
    basicprice.textContent = "$199.99";
    proprice.textContent = "$249.99";
    masterprice.textContent = "$349.99";
  }
});
```

------------------------------------------------------------------------

## 🎨 Styling (CSS)

The project uses responsive CSS including media queries to ensure proper
layout on small screens. The toggle switch is built using pure CSS and
transforms smoothly between states.

------------------------------------------------------------------------

## 📱 Responsive Behavior

-   Desktop: Plans displayed in a row\
-   Tablet & Mobile: Text size adjusts and spacing improves\
-   Mobile: Layout stays readable and toggle remains centered

------------------------------------------------------------------------

## 🛠 Technologies Used

-   **HTML5**
-   **CSS3 (Flexbox, Media Queries)**
-   **JavaScript (DOM Events)**

------------------------------------------------------------------------

## 📦 Installation / Usage

1.  Download or clone the repository:

```{=html}
<!-- -->
```
    git clone https://github.com/S-han8/pricing-toggle.git

2.  Open the project folder.

3.  Run the `index.html` file in your browser.

------------------------------------------------------------------------

## 💡 Customization

You can easily: - Change prices\
- Edit colors\
- Modify the toggle size\
- Style the cards

All changes can be done in `style.css` and `main.js`.

------------------------------------------------------------------------

## 📜 License

This project is free to use and modify for personal or commercial
purposes.

------------------------------------------------------------------------

## 👤 Author

**Mahmoud Mostafa Abdul Aziz Ahmed**

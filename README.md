# BMI Calculator

A body mass index (BMI) calculator built for web programming practice, in two versions: client-side JavaScript and server-side PHP.

## JavaScript version (`index.html`, `script.js`, `style.css`)

- Calculates BMI from weight and height, with input checks on both fields
- Shows the BMI category (underweight, normal weight, overweight or obesity) with colour coding
- Weight adjustment card: how many kg to reach a healthy BMI range
- `index2.html` is an alternative layout with a banner image

**Run it:** open `index.html` in a browser.

## PHP version (`php-version/`)

- `bmi.php` reads weight and height sent by a POST form, validates them with `filter_input`, and calculates BMI on the server
- `bmi.html` is a separate quantity calculator exercise (RM5 per item, quantity 1–20)

**Run it:** copy the folder into XAMPP's `htdocs` and open it through `http://localhost/`.

## Tech stack

HTML, CSS, JavaScript, PHP

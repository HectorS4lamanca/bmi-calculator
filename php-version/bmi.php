<?php
// Check whether the form was submitted using POST
if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    die("Please submit the BMI form first.");
}

// Get input values and validate them
$weight = filter_input(INPUT_POST, "weight", FILTER_VALIDATE_FLOAT);
$height_cm = filter_input(INPUT_POST, "height_cm", FILTER_VALIDATE_FLOAT);

// Display the student's name and ID
echo "<h2>BMI Calculator</h2>";
echo "<p><strong>Name:</strong> Azfar Muiz</p>";

// Validate input values
if ($weight === false || $weight === null ||
    $height_cm === false || $height_cm === null ||
    $weight <= 0 || $height_cm <= 0) {

    echo "<p style='color:red;'>Invalid input. Please enter valid values.</p>";
    echo "<a href='bmi.html'>Go Back</a>";
    exit;
}

// Convert height from centimetres to metres
$height_m = $height_cm / 100;

// Calculate BMI
$bmi = $weight / ($height_m * $height_m);

// Display the original BMI result
echo "<h3>Your BMI Result</h3>";
echo "<p>Weight: " . $weight . " kg</p>";
echo "<p>Height: " . $height_cm . " cm</p>";
echo "<p>Your BMI is: <strong>" . number_format($bmi, 2) . "</strong></p>";

echo "<br><a href='bmi.html'>Calculate Again</a>";
?>

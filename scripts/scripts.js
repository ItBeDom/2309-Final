const registrationForm = document.getElementById("registration-form");

if (registrationForm) {
    const formMessage = document.getElementById("form-message");

    registrationForm.noValidate = true;

    registrationForm.addEventListener("submit", function(event) {
        let errors = [];

        const fullName = document.getElementById("full-name").value.trim();
        const email = document.getElementById("email").value.trim();
        const phone = document.getElementById("phone").value.trim();
        const age = Number(document.getElementById("age").value);
        const membership = document.getElementById("membership").value;
        const fitnessGoals = document.getElementById("fitness-goals").value.trim();
        const emergencyContact = document.getElementById("emergency-contact").value.trim();
        const emergencyPhone = document.getElementById("emergency-phone").value.trim();
        const workoutTime = document.querySelector(
            'input[name="workout-time"]:checked'
        );
        const terms = document.getElementById("terms").checked;

        if (fullName.length < 3 || fullName.indexOf(" ") === -1) {
            errors.push("Enter your first and last name.");
        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {
            errors.push("Enter a valid email address.");
        }

        const phoneDigits = phone.replace(/\D/g, "");
        const phonePattern = /^[0-9+\s().-]+$/;

        if (!phonePattern.test(phone) ||
            phoneDigits.length < 10 ||
            phoneDigits.length > 15) {
            errors.push("Enter a valid phone number with 10 to 15 digits.");
        }

        if (!Number.isInteger(age) || age < 16 || age > 100) {
            errors.push("Age must be between 16 and 100.");
        }

        if (membership === "") {
            errors.push("Choose a membership type.");
        }

        if (fitnessGoals.length < 5) {
            errors.push("Please describe your fitness goals.");
        }

        if (emergencyContact.length < 3) {
            errors.push("Enter an emergency contact name.");
        }

        const emergencyDigits = emergencyPhone.replace(/\D/g, "");

        if (!phonePattern.test(emergencyPhone) ||
            emergencyDigits.length < 10 ||
            emergencyDigits.length > 15) {
            errors.push("Enter a valid emergency contact phone number.");
        }

        if (workoutTime === null) {
            errors.push("Select a preferred workout time.");
        }

        if (!terms) {
            errors.push("You must agree to the Terms and Conditions.");
        }

        if (errors.length > 0) {
            event.preventDefault();

            formMessage.innerHTML =
                "<strong>Please correct the following:</strong><br>" +
                errors.join("<br>");

            formMessage.style.color = "#9b2c2c";

            formMessage.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });
        } else {
            formMessage.textContent =
                "Your information is valid. Submitting form...";

            formMessage.style.color = "#596044";
        }
    });
}

const exercises = [
            { name: "Push-ups", category: "upper", amount: "3 sets of 10 reps" },
            { name: "Dumbbell Shoulder Press", category: "upper", amount: "3 sets of 10 reps" },
            { name: "Bicep Curls", category: "upper", amount: "3 sets of 12 reps" },
            { name: "Tricep Dips", category: "upper", amount: "3 sets of 10 reps" },
            { name: "Bodyweight Squats", category: "lower", amount: "3 sets of 15 reps" },
            { name: "Reverse Lunges", category: "lower", amount: "3 sets of 10 reps per leg" },
            { name: "Glute Bridges", category: "lower", amount: "3 sets of 12 reps" },
            { name: "Calf Raises", category: "lower", amount: "3 sets of 15 reps" },
            { name: "Plank", category: "core", amount: "3 rounds of 30 seconds" },
            { name: "Bicycle Crunches", category: "core", amount: "3 sets of 20 reps" },
            { name: "Dead Bugs", category: "core", amount: "3 sets of 10 reps per side" },
            { name: "Mountain Climbers", category: "core", amount: "3 rounds of 30 seconds" },
            { name: "Jumping Jacks", category: "cardio", amount: "3 rounds of 45 seconds" },
            { name: "High Knees", category: "cardio", amount: "3 rounds of 30 seconds" },
            { name: "Brisk Treadmill Walk", category: "cardio", amount: "5 minutes" },
            { name: "Stationary Bike", category: "cardio", amount: "5 minutes" }
        ];

        
        const categoryMenu = document.getElementById("workout-category");
        const generateButton = document.getElementById("generate-workout");
        const resultsArea = document.getElementById("workout-results");

        function generateWorkout() {
            const selectedCategory = categoryMenu.value;
            let availableExercises = [];

            for (let i = 0; i < exercises.length; i++) {
                if (selectedCategory === "all" ||
                    exercises[i].category === selectedCategory) {
                    availableExercises.push(exercises[i]);
                }
            }

            availableExercises.sort(function() {
                return Math.random() - 0.5;
            });

            const workout = availableExercises.slice(0, 3);
            let workoutHTML = "<p>Here are your three exercises:</p><ol>";

            for (let i = 0; i < workout.length; i++) {
                workoutHTML += "<li><strong>" + workout[i].name +
                    "</strong> — " + workout[i].amount + "</li>";
            }

            workoutHTML += "</ol>";
            resultsArea.innerHTML = workoutHTML;
        }

    
        if (categoryMenu && generateButton && resultsArea) {
            generateButton.addEventListener("click", generateWorkout);
        }
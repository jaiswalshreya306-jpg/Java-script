
const zodiacSigns = [
    "Aries", "Taurus", "Gemini", "Cancer",
    "Leo", "Virgo", "Libra", "Scorpio",
    "Sagittarius", "Capricorn", "Aquarius", "Pisces"
];

const compliments = [
    "You are amazing!",
    "You have a beautiful smile.",
    "You are smarter than you think.",
    "You make the world a better place.",
    "You have a wonderful personality.",
    "You are incredibly talented.",
    "You are a kind and caring person.",
    "You have a great sense of humor.",
    "You are full of positive energy.",
    "You are stronger than you realize.",
    "You have a heart of gold.",
    "You are a true inspiration.",
    "You are wonderfully unique.",
    "You bring happiness to others.",
    "You have an amazing imagination.",
    "You are doing a great job.",
    "You are a ray of sunshine.",
    "You have a beautiful soul.",
    "You are thoughtful and considerate.",
    "You have a fantastic attitude.",
    "You are a natural problem solver.",
    "You are full of wonderful ideas.",
    "You deserve to be proud of yourself.",
    "You make people feel valued.",
    "You have incredible potential.",
    "You are a joy to be around.",
    "You are brave enough to try new things.",
    "You are making a difference.",
    "You have a lovely way of expressing yourself.",
    "You are capable of great things.",
    "You are simply wonderful!"
];

const complimentCards = [
    "You are a wonderful person!",
    "Your smile makes the world brighter.",
    "You are full of amazing ideas.",
    "You have a beautiful heart.",
    "You are stronger than you think.",
    "You bring positivity wherever you go.",
    "You are truly one of a kind.",
    "You have an amazing personality.",
    "You deserve all the happiness in the world.",
    "You make a difference every day.",
    "You are talented and creative.",
    "You have a great sense of humor.",
    "You are a source of inspiration.",
    "You are doing better than you realize.",
    "You have a lovely way of making people smile.",
    "You are kind, caring, and thoughtful.",
    "You have the power to achieve great things.",
    "You make ordinary moments special.",
    "You are a beautiful soul.",
    "Never forget how amazing you are!"
];

const predictions = [
    "Today may bring you a wonderful surprise.",
    "A new opportunity could come your way.",
    "Your hard work may soon bring positive results.",
    "Today is a good day to try something new.",
    "You may receive some happy news today.",
    "A positive conversation could brighten your day.",
    "Trust yourself while making important decisions.",
    "Today could be full of creativity and inspiration.",
    "You may discover something interesting today.",
    "A small achievement may make you feel proud.",
    "Be open to unexpected opportunities.",
    "Today is a great day to learn something new.",
    "Your patience may bring rewarding results.",
    "A friend may bring happiness into your day.",
    "You might find a fresh perspective on an old problem.",
    "Focus on your goals and stay motivated.",
    "A peaceful moment may bring you clarity.",
    "Your creativity could lead to exciting ideas.",
    "Today is a chance to make a fresh start.",
    "Something positive may happen when you least expect it."
];

// Get form
const form = document.getElementById("astroForm");

// Get random item
function getRandomItem(array) {
    return array[Math.floor(Math.random() * array.length)];
}

// Calculate Zodiac Sign
function getZodiacSign(day, month) {

    if ((month == 3 && day >= 21) || (month == 4 && day <= 19))
        return zodiacSigns[0];

    if ((month == 4 && day >= 20) || (month == 5 && day <= 20))
        return zodiacSigns[1];

    if ((month == 5 && day >= 21) || (month == 6 && day <= 20))
        return zodiacSigns[2];

    if ((month == 6 && day >= 21) || (month == 7 && day <= 22))
        return zodiacSigns[3];

    if ((month == 7 && day >= 23) || (month == 8 && day <= 22))
        return zodiacSigns[4];

    if ((month == 8 && day >= 23) || (month == 9 && day <= 22))
        return zodiacSigns[5];

    if ((month == 9 && day >= 23) || (month == 10 && day <= 22))
        return zodiacSigns[6];

    if ((month == 10 && day >= 23) || (month == 11 && day <= 21))
        return zodiacSigns[7];

    if ((month == 11 && day >= 22) || (month == 12 && day <= 21))
        return zodiacSigns[8];

    if ((month == 12 && day >= 22) || (month == 1 && day <= 19))
        return zodiacSigns[9];

    if ((month == 1 && day >= 20) || (month == 2 && day <= 18))
        return zodiacSigns[10];

    return zodiacSigns[11];
}

// Form Submit
form.addEventListener("submit", (e) => {

    e.preventDefault();

    const name = document.getElementById("name").value;
    const surname = document.getElementById("surname").value;
    const day = parseInt(document.getElementById("day").value);
    const month = parseInt(document.getElementById("month").value);
    const year = parseInt(document.getElementById("year").value);

    const result = document.getElementById("result");

    // Validate date
    const birthDate = new Date(year, month - 1, day);

    if (
        birthDate.getFullYear() !== year ||
        birthDate.getMonth() !== month - 1 ||
        birthDate.getDate() !== day
    ) {
        result.innerHTML = "Please enter a valid date of birth!";
        return;
    }

    if (birthDate > new Date()) {
        result.innerHTML = "Date of birth cannot be in the future!";
        return;
    }

    // Get Zodiac Sign
    const zodiac = getZodiacSign(day, month);

    // Random content
    const compliment = getRandomItem(compliments);
    const card = getRandomItem(complimentCards);
    const prediction = getRandomItem(predictions);

    // Display Result
    result.innerHTML = `
        <h2>Hello, ${name} ${surname}!</h2>
        <h3>Your Zodiac Sign: ${zodiac}</h3>

        <div class="card">
            <h3>Your Compliment</h3>
            <p>${compliment}</p>
        </div>

        <div class="card">
            <h3>Compliment Card</h3>
            <p>${card}</p>
        </div>

        <div class="card">
            <h3>Your Prediction</h3>
            <p>${prediction}</p>
        </div>
    `;
});

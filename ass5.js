        const setupText = document.getElementById('setup');
        const punchlineText = document.getElementById('punchline');
        const nextBtn = document.getElementById('next-btn');

        
//<p id="jokeNumber"></p>

let count = 1;

        async function getJoke() {
            punchlineText.classList.add('opacity-0');
            setupText.innerText = "Fetching a new one...";
            nextBtn.disabled = true;

            try {
                const response = await fetch('https://official-joke-api.appspot.com/random_joke');
                const data = await response.json();

                setupText.innerText = data.setup;

                setTimeout(() => {
                    punchlineText.innerText = data.punchline;
                    punchlineText.classList.remove('opacity-0');
                    nextBtn.disabled = false;
                }, 1000);

            } catch (error) {
                setupText.innerText = "The comedian is on a break!";
                punchlineText.innerText = "Please check your connection.";
                punchlineText.classList.remove('opacity-0');
                nextBtn.disabled = false;
            }
        }

        nextBtn.addEventListener('click', getJoke);

        window.onload = getJoke;
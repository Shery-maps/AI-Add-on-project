function displayPoem(response) {
  new Typewriter("#poem", {
    strings: response.data.answer,
    autoStart: true,
    delay: 20,
    cursor: "🖊️",
  });
}

function generatePoem(event) {
  event.preventDefault();

  let searchInput = document.querySelector("#instructions");
  let apiKey = "4300a976o5b9aabeb554726cfa24edtc";
  let context =
    "You have a vast knowledge on all things and can write about any topic. Generate a 4 line poem in basic HTML, do not include title and code block, sign the poem with 'SheCodes AI' inside a <strong> element at the end of the poem.";
  let prompt = `Generate a short poem in English about ${searchInput.value}`;

  let apiUrl = `https://api.shecodes.io/ai/v1/generate?prompt=${prompt}&context=${context}&key=${apiKey}`;

  let poemElement = document.querySelector("#poem");
  poemElement.classList.remove("hidden");
  poemElement.innerHTML = `<div class="blink">⏳Generating an English poem about ${searchInput.value}🖊️</div>`;

  axios.get(apiUrl).then(displayPoem);
}

let searchFormElement = document.querySelector("#search-form");
searchFormElement.addEventListener("submit", generatePoem);

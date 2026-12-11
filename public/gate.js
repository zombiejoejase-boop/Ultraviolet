// Password required to enter the site.
const GATE_PASSWORD = "TFNxSD1#3";
// Remembered in this browser until the visitor presses Lock.
const STORAGE_KEY = "uv-gate-unlocked";

const gate = document.getElementById("gate");
const home = document.getElementById("home");
const card = document.getElementById("gate-form");
const passwordInput = document.getElementById("password");
const error = document.getElementById("error");

function showHome() {
	gate.hidden = true;
	home.hidden = false;
	document.getElementById("address").focus();
}

function showGate() {
	home.hidden = true;
	gate.hidden = false;
	error.hidden = true;
	passwordInput.value = "";
	passwordInput.focus();
}

card.addEventListener("submit", (event) => {
	event.preventDefault();

	if (passwordInput.value.trim() === GATE_PASSWORD) {
		localStorage.setItem(STORAGE_KEY, "1");
		showHome();
		return;
	}

	error.hidden = false;
	card.classList.remove("shake");
	void card.offsetWidth; // restart the animation
	card.classList.add("shake");
	passwordInput.select();
});

passwordInput.addEventListener("input", () => {
	error.hidden = true;
});

document.getElementById("lock").addEventListener("click", () => {
	localStorage.removeItem(STORAGE_KEY);
	showGate();
});

// Sends the visitor into the proxy, using the prefix from uv.config.js.
document.getElementById("browse-form").addEventListener("submit", (event) => {
	event.preventDefault();

	const address = document.getElementById("address").value.trim();
	if (!address) return;

	const url = /^[a-z][a-z0-9+.-]*:\/\//i.test(address)
		? address
		: "https://" + address;

	location.href = "/service/" + xorEncode(url);
});

// Mirrors the default xor codec in src/rewrite/codecs.js.
function xorEncode(str) {
	let result = "";
	for (let i = 0; i < str.length; i++) {
		const char = str[i];
		result += i % 2 ? String.fromCharCode(char.charCodeAt(0) ^ 2) : char;
	}
	return encodeURIComponent(result);
}

if (localStorage.getItem(STORAGE_KEY) === "1") {
	showHome();
} else {
	passwordInput.focus();
}

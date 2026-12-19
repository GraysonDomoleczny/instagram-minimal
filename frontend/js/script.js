const homeBtn = document.getElementById("home-btn");
const home = document.getElementById("home");
const storyBtns = document.querySelectorAll('[id^="story-"]');

const storyViewer = document.getElementById("story-viewer");
const storyName = document.getElementById("story-name");

const messagesBtn = document.getElementById("messages-btn");
const messages = document.getElementById("messages");

function showSection(section) {
	home.classList.toggle(
		"hidden",
		section !== home && section !== storyViewer,
	);
	storyViewer.classList.toggle("hidden", section !== storyViewer);
	messages.classList.toggle("hidden", section !== messages);

	homeBtn.classList.toggle("active", section === home);
	messagesBtn.classList.toggle("active", section === messages);
}

homeBtn.addEventListener("click", () => {
	showSection(home);
});

storyBtns.forEach((story) => {
	story.addEventListener("click", () => {
		storyBtns.forEach((btn) => {
			btn.classList.toggle("active", btn === story);
		});

		const storyId = story.id.replace("story-", "").replace("-btn", "");

		storyName.textContent = `Friend ${storyId}`;

		showSection(storyViewer);
	});
});

messagesBtn.addEventListener("click", () => {
	showSection(messages);
});

import { marked } from "marked";
import DOMPurify from "dompurify";
import hljs from "highlight.js";

import "./style.css";
import "./docs.css";

const README_URL =
	"https://raw.githubusercontent.com/coolcat702/iota/HEAD/README.md";

const article = document.querySelector("#readme");
const toc = document.querySelector("#table-of-contents");

marked.setOptions({ gfm: true, breaks: false });

function slugify(text) {
	return text
		.toLowerCase()
		.trim()
		.replace(/[^\p{L}\p{N}\s-]/gu, "")
		.replace(/\s+/g, "-");
}

function renderMarkdown(source) {
	const html = marked.parse(source);
	article.innerHTML = DOMPurify.sanitize(html);
}

function buildTableOfContents() {
	const headings = article.querySelectorAll("h2, h3");
	const usedIds = new Set();

	toc.replaceChildren();

	for (const heading of headings) {
		const baseId = slugify(heading.textContent) || "section";
		let id = baseId;
		let suffix = 1;

		while (usedIds.has(id)) {
			id = `${baseId}-${suffix++}`;
		}

		usedIds.add(id);
		heading.id = id;

		const link = document.createElement("a");
		link.href = `#${id}`;
		link.textContent = heading.textContent;

		if (heading.tagName === "H3") {
			link.classList.add("toc-subsection");
		}

		toc.appendChild(link);
	}
}

function highlightCode() {
	article.querySelectorAll("pre code").forEach(block => {
		hljs.highlightElement(block);
	});
}

function setupHeadingLinks() {
	article.querySelectorAll("h1, h2, h3").forEach(heading => {
		if (!heading.id) {
			heading.id = slugify(heading.textContent);
		}
	});
}

function setupNavigation() {
	toc.addEventListener("click", event => {
		const link = event.target.closest("a");

		if (!link) return;

		const target = document.getElementById(
			decodeURIComponent(link.hash.slice(1)),
		);

		if (!target) return;

		event.preventDefault();

		history.pushState(null, "", link.hash);
		target.scrollIntoView({ behavior: "smooth", block: "start" });
	});
}

async function render() {
	try {
		const response = await fetch(README_URL);

		if (!response.ok) {
			throw new Error(`GitHub returned ${response.status}`);
		}

		const readme = await response.text();

		renderMarkdown(readme);
		setupHeadingLinks();
		buildTableOfContents();
		highlightCode();
		setupNavigation();
	} catch (error) {
		console.error("Failed to load Iota README:", error);

		article.innerHTML = `
			<h1>Documentation unavailable</h1>
			<p>Could not load the compiler README from GitHub.</p>
			<p>
				<a href="https://github.com/coolcat702/iota/blob/HEAD/README.md">
					View the README on GitHub ↗
				</a>
			</p>
		`;
	}
}

render();

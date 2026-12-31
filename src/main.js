import "./style.css";

const github = "https://github.com/coolcat702/iota";

const codeExample = `module Main |=

let Op : Type = String * (Float -> Float -> Float);

let OpTable : Type = List Op;

let add_op : Op
    = "+" * add;

let sub_op : Op
    = "-" * sub;

let mul_op : Op
    = "*" * mul;

let div_op : Op
    = "/" * div;

let ops : OpTable
    = [add_op, sub_op, mul_op, div_op];

# The function stored under \`name\`, if the table has one.
let find_op : OpTable -> String -> Maybe (Float -> Float -> Float)
    = @ ? List:Nil, _ -> Maybe:Nil
        ? List:Cons ((n * f) * rest), name ->
            cond (eq n name) (Maybe:Val f) (find_op rest name)
    ;
;

let eval_op
    : OpTable -> String -> Float -> Float -> Maybe Float
    = @table, op_name, x, y ->
        map (@f -> f x y;) (find_op table op_name)
    ;
;

let main
    : IO Unit
    = println (eval_op ops "*" 6.0 7.0) > then
    < println (eval_op ops "/" 1.0 4.0) > then
    < println (eval_op ops "^" 2.0 3.0)
;`;

function escapeHTML(str) {
	return str
		.replaceAll("&", "&amp;")
		.replaceAll("<", "&lt;")
		.replaceAll(">", "&gt;");
}

function highlightIota(source) {
	const escaped = escapeHTML(source);

	return escaped.replace(
		/(#.*$)|(@[a-zA-Z_]\w*)|\b(module|type|let|if|then|else|match|with)\b|\b(OpTable|Op|String|Float|List|Maybe|IO|Unit)\b|\b\d+(?:\.\d+)?\b|([A-Z][a-zA-Z_]\w*:)/gm,
		(
			match,
			comment,
			binder,
			keyword,
			type,
			number,
			constructor,
		) => {
			if (comment)
				return `<span class="comment">${comment}</span>`;
			if (binder)
				return `<span class="binder">${binder}</span>`;
			if (keyword)
				return `<span class="kw">${keyword}</span>`;
			if (type) return `<span class="type">${type}</span>`;
			if (number) return `<span class="num">${number}</span>`;
			if (constructor)
				return `<span class="constructor">${constructor}</span>`;
			return match;
		},
	);
}

function renderCode(source) {
	const lines = source.split("\n");

	return `
		<div class="iota-editor">
			<div class="iota-line-numbers" aria-hidden="true">
				${lines.map((_, i) => `<span>${i + 1}</span>`).join("")}
			</div>
			<pre><code>${highlightIota(source)}</code></pre>
		</div>
	`;
}

document.querySelector("#app").innerHTML = `
	<div class="site-shell">
		<header class="topbar">
			<a class="wordmark" href="./" aria-label="Iota home">
				<img class="brand-greg" src="./assets/greg.svg" alt="" width="34" height="34" />
				<h2>ιota</h2>
			</a>

			<nav class="navigation" aria-label="Main navigation">
				<a href="./">Home</a>
				<a href="./docs.html">Docs</a>
				<a href="${github}" target="_blank" rel="noopener noreferrer">
					Source <span class="external">↗</span>
				</a>
			</nav>
		</header>

		<main>
			<section class="intro">
				<div class="intro-copy">
					<p class="intro-description">
						Iota is a dependently typed functional language exploring programming, type theory, and compiler design.
					</p>

					<div class="intro-links">
						<a class="primary-link" href="${github}" target="_blank" rel="noopener noreferrer">
							Browse the source <span>↗</span>
						</a>
						<a class="text-link" href="./docs.html">Documentation →</a>
					</div>
					<p class="greg-caption">Greg, our mascot, is chilling right here.</p>
				</div>
				<img class="greg-hero" src="./assets/greg.svg" alt="Greg, the Iota mascot, chilling" width="220" height="220" />
			</section>

			<section class="code-section" id="example">
				<div class="section-heading">
					<span class="section-number">01</span>
					<h2>Code example</h2>
				</div>

				<div class="code-window">
					<div class="code-header">
						<span>life.iota</span>
						<div class="code-header-actions">
							<span class="code-language">IOTA</span>
							<button class="iota-copy" id="copy-iota" type="button">Copy</button>
						</div>
					</div>

					${renderCode(codeExample)}
				</div>

				<p class="code-caption">
					A small operator table. Iota's pattern matching and recursive definitions make operator lookup explicit,
					while Maybe represents missing operators without requiring exceptions.
				</p>
			</section>

			<section class="content-section" id="language">
				<div class="section-heading">
					<span class="section-number">02</span>
					<h2>Language features</h2>
				</div>

				<div class="feature-list">
					<article class="feature-row">
						<span class="feature-index">a.</span>
						<div class="feature-copy">
							<h3>Dependent type theory</h3>
							<p>
								Dependent functions and pairs, universe polymorphism,
								equality, singleton types, and type-indexed data
								constructors.
							</p>
						</div>
						<span class="feature-mark">(x : A) -&gt; B x</span>
					</article>

					<article class="feature-row">
						<span class="feature-index">b.</span>
						<div class="feature-copy">
							<h3>Functional programming</h3>
							<p>
								Algebraic data types, recursion, pattern matching,
								higher-order functions, and function composition.
							</p>
						</div>
						<span class="feature-mark">@x -&gt; M;</span>
					</article>

					<article class="feature-row">
						<span class="feature-index">c.</span>
						<div class="feature-copy">
							<h3>Explicit resource semantics</h3>
							<p>
								Linear arguments and erased arguments are represented
								in the type system and compiler pipeline.
							</p>
						</div>
						<span class="feature-mark">(1 x : T)</span>
					</article>

					<article class="feature-row">
						<span class="feature-index">d.</span>
						<div class="feature-copy">
							<h3>Effects and standard library</h3>
							<p>
								IO, filesystem and process operations, strings,
								collections, JSON, time, and foreign-function
								interfaces.
							</p>
						</div>
						<span class="feature-mark">IO Unit</span>
					</article>
				</div>
			</section>

			<section class="content-section" id="compiler">
				<div class="section-heading">
					<span class="section-number">03</span>
					<h2>Compiler</h2>
				</div>

				<div class="compiler-info">
					<p>
						The compiler is implemented in Rust. The frontend elaborates
						source programs into a typed intermediate representation,
						followed by erasure, specialization, optimization, and
						backend code generation.
					</p>

					<a class="primary-link" href="${github}" target="_blank" rel="noopener noreferrer">
						Source code on GitHub <span>↗</span>
					</a>
				</div>
			</section>
		</main>

		<footer class="site-footer">
			<img class="footer-greg" src="./assets/greg.svg" alt="" width="30" height="30" />
			<span>Greg is chilling in the compiler too.</span>
		</footer>
	</div>

	<img class="greg-chill" src="./assets/greg.svg" alt="Greg is chilling" title="Greg is chilling" />
`;

const copyButton = document.querySelector("#copy-iota");

copyButton.addEventListener("click", async () => {
	const originalText = "Copy";

	try {
		await navigator.clipboard.writeText(codeExample);
		copyButton.textContent = "Copied!";
	} catch {
		copyButton.textContent = "Copy failed";
	}

	window.setTimeout(() => {
		copyButton.textContent = originalText;
	}, 1500);
});

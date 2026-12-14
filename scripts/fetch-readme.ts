const repository = "coolcat702/iota";

const apiResponse = await fetch(`https://api.github.com/repos/${repository}`);

if (!apiResponse.ok) {
	throw new Error(
		`Failed to get repository information: ${apiResponse.status}`,
	);
}

const repoInfo = await apiResponse.json();
const branch = repoInfo.default_branch;

const readmeUrl = `https://raw.githubusercontent.com/${repository}/${branch}/README.md`;

const readmeResponse = await fetch(readmeUrl);

if (!readmeResponse.ok) {
	throw new Error(`Failed to fetch README.md: ${readmeResponse.status}`);
}

const readme = await readmeResponse.text();

await Deno.writeTextFile("compiler-readme.md", readme);

console.log(`Fetched README.md from ${repository}@${branch}`);

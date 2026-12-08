import fs from 'node:fs/promises';

const currDirContent = await fs.readdir('.');

for (const directory of currDirContent) {
	if (!(await fs.stat(directory)).isDirectory() || directory.includes('.')) {
		continue;
	}

	const files = await fs.readdir(directory);
	for (const file of files) {
		const fileContent = await fs.readFile(`${directory}/${file}`, 'utf8');
		const fileData = JSON.parse(fileContent);
		const fileKeys = Object.keys(fileData);
		fileKeys.sort((a, b) => a.localeCompare(b));

		const output = {};
		for (let key of fileKeys) {
			output[key] = fileData[key];
		}

		await fs.writeFile(`${directory}/${file}`, JSON.stringify(output, null, 4));
	}
}

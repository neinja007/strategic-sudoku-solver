const loadSudokus = async () => {
	const file = Bun.file('./big-data/sudoku.csv');
	// const file = Bun.file('./dataset/sample.csv');
	const contents = await file.text();

	const sudokus = contents
		.split('\n')
		.slice(1, 1001)
		.map((s) => s.split(',')[0]!.trim());

	Bun.write('./dataset/export.txt', JSON.stringify(sudokus));
};

await loadSudokus();

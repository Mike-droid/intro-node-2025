const fs = require('fs');
const path = require('path');

async function transcribeAudio(audioFilePath, apiKey) {
	try {
		if (!fs.existsSync(audioFilePath)) {
			throw new Error('Audio file does not exist');
		}

		const audioFile = fs.readFileSync(audioFilePath);
		const formData = new FormData();
		const blob = new Blob([audioFile], { type: 'audio/mpeg' });

		formData.append('file', blob, path.basename(audioFilePath));
		formData.append('model', 'whisper-1');

		const response = await fetch(
			'https://api.openai.com/v1/audio/transcriptions',
			{
				method: 'POST',
				headers: {
					Authorization: `Bearer ${apiKey}`,
				},
				body: formData,
			}
		);

		if (!response.ok) {
			const errorData = await response.json();
			throw new Error(
				`Error: ${response.status} ${response.statusText} - ${errorData.error.message}`
			);
		}

		const data = await response.json();
		const transcription = data.text;

		const outputFilePath = path.join(
			path.dirname(audioFile),
			`${path.basename(audioFile, path.extname(audioFile))}_transcription.txt`
		);

		fs.writeFileSync(outputFilePath, transcription);
		console.log(`Transcription saved to ${outputFilePath}`);
		return transcription;
	} catch (error) {
		console.error('Error during transcription:', error.message);
		throw error;
	}
}

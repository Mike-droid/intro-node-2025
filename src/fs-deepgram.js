import fs from 'fs';
import { createClient } from '@deepgram/sdk';
process.loadEnvFile();

const listen = async () => {
	const deepgramApiuKey = process.env.AUDIO_KEY;
	const url =
		'https://static.deepgram.com/examples/Bueller-Life-moves-pretty-fast.wav';
	const deepgram = createClient(deepgramApiuKey);

	const { result, error } = await deepgram.listen.prerecorded.transcribeUrl(
		{ url },
		{ model: 'nova-3', language: 'en' }
	);

	if (!error) {
		console.dir(result, { depth: null });
		const transcript = result.results.channels[0].alternatives[0].transcript;
		fs.writeFileSync('transcript.txt', new Date() + '\n\n' + transcript);
	}
};

listen();


export class ConsoleEmailService {
	async send(params: {
		to: string[],
		subject: string,
		body: string,
	}): Promise<boolean> {
		console.log(`Sending email:`);
		console.log(`To:`, params.to.join(', '));
		console.log(`Subject:`, params.subject);
		console.log(`Body:`, params.body);
		return true;
	}
}
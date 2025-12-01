
import { ConsoleEmailService } from '../services/email/ConsoleEmailService';

export class ServiceContainer {
	email: ConsoleEmailService;
	constructor(dependencies: {
		email: ConsoleEmailService;
	}) {
		this.email = dependencies.email;
	}
}
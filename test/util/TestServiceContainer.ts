
import { mock, MockProxy } from 'jest-mock-extended';
import { ServiceContainer } from '../../src/core/ServiceContainer';
import { ConsoleEmailService } from '../../src/services/email/ConsoleEmailService';

export class TestServiceContainer extends ServiceContainer {
	constructor() {
		super({
			email: mock<ConsoleEmailService>(),
		});
	}
}
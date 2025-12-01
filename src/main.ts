
import { build_app } from './core/App';
import { ServiceContainer } from './core/ServiceContainer';
import { ConsoleEmailService } from './services/email/ConsoleEmailService';

const services = new ServiceContainer({
	email: new ConsoleEmailService(),
});
const app = build_app(services);
const port = process.env.PORT || 3000;
app.listen(port, () => {
	console.log(`Example app listening on port ${port}`);
});
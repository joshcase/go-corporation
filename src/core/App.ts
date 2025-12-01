
import express, { Application, Request, Response } from 'express';
import { create } from 'express-handlebars';
import path from 'path';
import { ServiceContainer } from './ServiceContainer';

const app: Application = express();

const hbs = create({
	defaultLayout: false,
});
app.engine('handlebars', hbs.engine);
app.set('view engine', 'handlebars');
app.set(`views`, path.join(__dirname, `../views`));

app.use(express.urlencoded({ extended: true }));

app.use((request: Request, _response: Response, next) => {
	request.services = app.services;
	next();
});

app.get(`/`, (_request: Request, response: Response) => {
	return response.render(`index`);
});

app.post(`/orders`, async (request: Request, response: Response) => {
	const possible_toppings = [ `ham`, `cheese`, `pineapple`, `salami` ];
	let toppings = ``;
	for (let topping of possible_toppings) {
		if (request.body[topping] != `on`) continue;
		toppings += `${topping}, `;
	}
	if (toppings.length > 2) toppings = toppings.slice(0, -2);
	const email = request.services.email;
	await email.send({
		to: [ request.body.email ],
		subject: `Your order receipt`,
		body: `Thank you for your order, ${request.body.name}! You ordered a pizza with the following toppings: ${toppings}.`,
	});
	return response.render(`receipt`, {
		name: request.body.name,
		email: request.body.email,
		toppings: toppings,
	});
});

export function build_app(services: ServiceContainer): Application {
	app.services = services;
	return app;
}
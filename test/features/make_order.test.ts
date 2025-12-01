
import * as cheerio from 'cheerio';
import { Application } from 'express';
import { MockProxy } from 'jest-mock-extended';
import request from 'supertest';
import { ConsoleEmailService } from '../../src/services/email/ConsoleEmailService';
import { build_test_app } from '../util/TestApp';

let app: Application;
beforeEach(async () => {
	app = build_test_app();
});
test(`can see form on home page`, async () => {
	const response = await request(app).get(`/`);
	expect(response.status).toBe(200);
	const html = cheerio.load(response.text);
	expect(html(`h1`).text()).toBe(`Make an order`);
	const form = html(`form#submit-order`);
	expect(form.length).toBe(1);
	expect(form.attr(`action`)).toBe(`/orders`);
	expect(form.attr(`method`)).toBe(`POST`);
	expect(form.find(`[name="name"]`).attr(`type`)).toBe(`text`);
	expect(form.find(`[name="email"]`).attr(`type`)).toBe(`text`);
	expect(form.find(`[name="ham"]`).attr(`type`)).toBe(`checkbox`);
	expect(form.find(`[name="cheese"]`).attr(`type`)).toBe(`checkbox`);
	expect(form.find(`[name="pineapple"]`).attr(`type`)).toBe(`checkbox`);
	expect(form.find(`[name="salami"]`).attr(`type`)).toBe(`checkbox`);
	expect(form.find(`[type="submit"]`).attr(`type`)).toBe(`submit`);
});
describe(`after an order is made successfully`, () => {
	let response: request.Response;
	beforeEach(async () => {
		response = await request(app)
			.post(`/orders`)
			.type(`form`)
			.send({
				name: `John Doe`,
				email: `john.doe@gmail.com`,
				ham: `on`,
				cheese: `on`,
				pineapple: `on`,
				salami: `on`,
			});
	});
	test(`the request is successful`, async () => {
		expect(response.status).toBe(200);
	});
	test(`receipt is shown to customer`, async () => {
		const html = cheerio.load(response.text);
		expect(html(`h1`).text()).toBe(`Receipt`);
		expect(html(`#name`).text()).toBe(`John Doe`);
		expect(html(`#email`).text()).toBe(`john.doe@gmail.com`);
		expect(html(`#toppings`).text()).toBe(`ham, cheese, pineapple, salami`);
	});
	test(`email is sent to customers`, async () => {
		const email = app.services.email as MockProxy<ConsoleEmailService>;
		const calls = email.send.mock.calls;
		expect(calls.length).toBe(1);
		const args = calls[0][0];
		expect(args.to).toContain(`john.doe@gmail.com`);
		expect(args.subject).toBe(`Your order receipt`);
		expect(args.body).toContain(`John Doe`);
		expect(args.body).toContain(`ham, cheese, pineapple, salami`);
	});
});
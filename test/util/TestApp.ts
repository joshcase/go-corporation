
import { Application } from 'express';
import { build_app } from '../../src/core/App';
import { TestServiceContainer } from './TestServiceContainer';

export function build_test_app(): Application {
	const services = new TestServiceContainer();
	return build_app(services);
}
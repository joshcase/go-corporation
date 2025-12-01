
import 'express-serve-static-core';
import { ServiceContainer } from '../src/core/ServiceContainer';

// Declaration merging for the 'express-serve-static-core' module, 
// which Express uses internally for its Request object.
declare module 'express-serve-static-core' {
  interface Application {
    services: ServiceContainer;
  }
  interface Request {
    /**
     * The authenticated user's ID, added by the auth middleware.
     * The `?` makes it optional, as it might not be present on public routes.
     */
    services: ServiceContainer;
  }
}
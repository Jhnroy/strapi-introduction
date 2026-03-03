/**
 * space router
 */

import { factories } from '@strapi/strapi';

export default factories.createCoreRouter('api::space.space', {
    config: {
    create: {
        middlewares: ["api::account.append-user", "api::account.check-existing-account", "api::account.spaces-middleware"],
    }
}
});

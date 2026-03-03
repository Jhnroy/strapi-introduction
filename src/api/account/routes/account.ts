/**
 * account router
 */

import { factories } from '@strapi/strapi';

export default factories.createCoreRouter('api::account.account', {
    config: {
    create: {
        middlewares: ["api::account.append-user", "api::account.check-existing-account"]
    }
}
});




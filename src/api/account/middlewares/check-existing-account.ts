/**
 * `check-existing-account` middleware
 */

import type { Core } from '@strapi/strapi';

export default (config, { strapi }: { strapi: Core.Strapi }) => {
  // Add your own logic here.
  return async (ctx, next) => {
    
    const user = ctx.state.user;

    if (!user) {
      return ctx.notFound('cannot find user');
    }

    const query = "SELECT * FROM accounts where id = user.1";

    const account = await strapi.documents("api::account.account").findFirst({
      filters: {
        user: user.id
      },
    });

    //pag merong ! is babaliktarin ang results
    if (account) {
      return ctx.notFound('already exists');
    }

    
    await next();
  };
};

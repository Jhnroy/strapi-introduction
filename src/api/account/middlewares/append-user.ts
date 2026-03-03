/**
 * `append-user` middleware
 */

import type { Core } from '@strapi/strapi';

export default (config, { strapi }: { strapi: Core.Strapi }) => {
  // Add your own logic here.
  return async (ctx, next) => {
    
    const user = ctx.state.user;

    if (!user) {
      return ctx.notFound('cannot find user');
    }

    ctx.request.body.data.user = user?.id
    

    // const test = "SELECT * FROM accounts where id = 1";
    // strapi.log.info(test);

    await next();
  };
};

/**
 * account controller
 */

import { factories } from '@strapi/strapi';
import { create } from 'domain';
import { config } from 'process';

export default factories.createCoreController('api::account.account');

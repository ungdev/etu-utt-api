import { Module } from '@nestjs/common';
import { WebhooksController } from '@/webhooks/webhooks.controller.js';
import { WebhooksService } from '@/webhooks/webhooks.service.js';
import { DnumModule } from '@/dnum/dnum.module.js';

/**
 * Defines the `Webhooks` module. This module handles all routes prefixed by `/`.
 */
@Module({
  controllers: [WebhooksController],
  providers: [WebhooksService],
  imports: [DnumModule],
})
export class WebhooksModule {}

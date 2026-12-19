import { Module } from '@nestjs/common';
import { DnumService } from '@/dnum/dnum.service.js';

/**
 * Defines the `Dnum` module.
 */
@Module({
  providers: [DnumService],
  exports: [DnumService],
})
export class DnumModule {}

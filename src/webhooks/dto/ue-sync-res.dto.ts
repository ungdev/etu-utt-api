import { ApiProperty } from '@nestjs/swagger';

export interface UeSyncError {
  ueCode: string | null;
  message: string;
}

export interface UeSyncStats {
  created: number;
  updated: number;
  failed: number;
  errors: UeSyncError[];
}

export class UeSyncErrorResDto {
  @ApiProperty({ nullable: true })
  ueCode: string | null;

  @ApiProperty()
  message: string;
}

export class UeSyncResDto {
  @ApiProperty()
  created: number;

  @ApiProperty()
  updated: number;

  @ApiProperty()
  failed: number;

  @ApiProperty({ type: UeSyncErrorResDto, isArray: true })
  errors: UeSyncErrorResDto[];
}

import { IsNotEmpty, IsOptional, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateApiKeyDto {
  @ApiProperty({
    example: 'My Service API Key',
    description: 'Name of the API key',
  })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({
    example: 'API key for my service integration',
    description: 'Description of the API key purpose',
  })
  @IsString()
  @IsOptional()
  description?: string;

  @ApiProperty({
    example: '2024-12-31T23:59:59.000Z',
    description: 'Expiration date for the API key (optional)',
  })
  @IsOptional()
  expiresAt?: Date;
}

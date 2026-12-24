import {
  IsString,
  Matches,
  MaxLength,
  MinLength,
} from 'class-validator';

export class InventoryAnalysisDto {
  @IsString()
  @MinLength(3)
  @MaxLength(500)
  @Matches(/\S/, { message: 'Pertanyaan tidak boleh kosong' })
  question: string;
}
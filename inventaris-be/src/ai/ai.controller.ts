import {
  Body,
  Controller,
  Post,
  UseGuards,
} from '@nestjs/common';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { AiService } from './ai.service.js';
import { InventoryAnalysisDto } from './dto/inventory-analysis.dto.js';

@UseGuards(JwtAuthGuard)
@Controller('ai')
export class AiController {
  constructor(private readonly aiService: AiService) {}

  @Post('inventory-analysis')
  analyzeInventory(@Body() dto: InventoryAnalysisDto) {
    return this.aiService.analyzeInventory(dto.question);
  }
}
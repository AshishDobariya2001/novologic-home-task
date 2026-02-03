import {
  Controller,
  Get,
  Put,
  Body,
  UseGuards,
  Param,
  Post,
  HttpCode,
  HttpStatus,
  Delete,
} from '@nestjs/common';
import {
  ApiTags,
  ApiBearerAuth,
  ApiOperation,
  ApiParam,
} from '@nestjs/swagger';
import { WidgetsService } from './widgets.service';
import { JwtAuthGuard } from '@/framework/guards/jwt-auth.guard';
import { UserContext } from '@/framework/decorators/user.decorator';
import { User } from '@/framework/interfaces';
import { errorInfos, Message } from '@/framework/constants/messages.constant';
import { ApiResponseTypes } from '@/framework/decorators/api-response-type.decorator';
import { UserWidgetDataResponse } from './model';
import {
  AddWidgetDto,
  CounterActionDto,
  ReorderWidgetsDto,
  UpdateWidgetsDto,
  UpdateWidgetSettingsDto,
} from './dto';

@ApiTags('Widgets')
@ApiBearerAuth()
@Controller('widgets')
@UseGuards(JwtAuthGuard)
export class WidgetsController {
  constructor(private readonly widgetsService: WidgetsService) {}

  @Get()
  @ApiOperation({ summary: 'Get all widgets for the current user' })
  @ApiResponseTypes([
    errorInfos.OK(Message.response.GET_RES('Widgets'), UserWidgetDataResponse),
    errorInfos.UNAUTHORIZED,
    errorInfos.INTERNAL_SERVER_ERROR,
  ])
  getWidgets(@UserContext() user: User): UserWidgetDataResponse {
    return this.widgetsService.getWidgets(user.id);
  }

  @Put()
  @ApiOperation({ summary: 'Replace all widgets' })
  @ApiResponseTypes([
    errorInfos.OK(
      Message.response.UPDATE_RES('Widgets'),
      UserWidgetDataResponse,
    ),
    errorInfos.BAD_REQUEST,
    errorInfos.UNAUTHORIZED,
    errorInfos.INTERNAL_SERVER_ERROR,
  ])
  updateWidgets(
    @UserContext() user: User,
    @Body() dto: UpdateWidgetsDto,
  ): UserWidgetDataResponse {
    return this.widgetsService.updateWidgets(user.id, dto.widgets);
  }

  @Put('reorder')
  @ApiOperation({ summary: 'Reorder widgets by ID list' })
  @ApiResponseTypes([
    errorInfos.OK(
      Message.response.UPDATE_RES('Widgets'),
      UserWidgetDataResponse,
    ),
    errorInfos.BAD_REQUEST,
    errorInfos.NOT_FOUND_ERROR('Widget'),
    errorInfos.UNAUTHORIZED,
    errorInfos.INTERNAL_SERVER_ERROR,
  ])
  reorderWidgets(
    @UserContext() user: User,
    @Body() dto: ReorderWidgetsDto,
  ): UserWidgetDataResponse {
    return this.widgetsService.reorderWidgets(user.id, dto.widgetIds);
  }

  @Put(':id/settings')
  @ApiOperation({ summary: 'Update a widget’s settings' })
  @ApiParam({ name: 'id', description: 'Widget ID' })
  @ApiResponseTypes([
    errorInfos.OK(
      Message.response.UPDATE_RES('Widget settings'),
      UserWidgetDataResponse,
    ),
    errorInfos.BAD_REQUEST,
    errorInfos.NOT_FOUND_ERROR('Widget'),
    errorInfos.UNAUTHORIZED,
    errorInfos.INTERNAL_SERVER_ERROR,
  ])
  updateWidgetSettings(
    @UserContext() user: User,
    @Param('id') widgetId: string,
    @Body() dto: UpdateWidgetSettingsDto,
  ): UserWidgetDataResponse {
    return this.widgetsService.updateWidgetSettings(
      user.id,
      widgetId,
      dto.settings,
    );
  }

  @Post(':id/counter')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Increment or decrement a counter widget' })
  @ApiParam({ name: 'id', description: 'Widget ID' })
  @ApiResponseTypes([
    errorInfos.OK(
      Message.response.UPDATE_RES('Counter'),
      UserWidgetDataResponse,
    ),
    errorInfos.BAD_REQUEST,
    errorInfos.NOT_FOUND_ERROR('Widget'),
    errorInfos.UNAUTHORIZED,
    errorInfos.INTERNAL_SERVER_ERROR,
  ])
  updateCounter(
    @UserContext() user: User,
    @Param('id') widgetId: string,
    @Body() dto: CounterActionDto,
  ): UserWidgetDataResponse {
    return this.widgetsService.updateCounterValue(
      user.id,
      widgetId,
      dto.action,
    );
  }

  @Post()
  @ApiOperation({ summary: 'Add a new widget' })
  @ApiResponseTypes([
    errorInfos.CREATED(
      Message.response.ADDED_RES('Widget'),
      UserWidgetDataResponse,
    ),
    errorInfos.BAD_REQUEST,
    errorInfos.UNAUTHORIZED,
    errorInfos.INTERNAL_SERVER_ERROR,
  ])
  addWidget(
    @UserContext() user: User,
    @Body() dto: AddWidgetDto,
  ): UserWidgetDataResponse {
    return this.widgetsService.addWidget(user.id, dto.type);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Remove a widget' })
  @ApiParam({ name: 'id', description: 'Widget ID' })
  @ApiResponseTypes([
    errorInfos.OK(
      Message.response.DELETE_RES('Widget'),
      UserWidgetDataResponse,
    ),
    errorInfos.NOT_FOUND_ERROR('Widget'),
    errorInfos.UNAUTHORIZED,
    errorInfos.INTERNAL_SERVER_ERROR,
  ])
  removeWidget(
    @UserContext() user: User,
    @Param('id') widgetId: string,
  ): UserWidgetDataResponse {
    return this.widgetsService.removeWidget(user.id, widgetId);
  }
}

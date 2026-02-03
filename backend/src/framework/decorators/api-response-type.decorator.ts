import { applyDecorators, Type } from '@nestjs/common';
import { ApiExtraModels, ApiResponse, getSchemaPath } from '@nestjs/swagger';
import { getMetadataStorage } from 'class-validator';

import {
  HeadersObject,
  SchemaObject,
} from '@nestjs/swagger/dist/interfaces/open-api-spec.interface';
import { ErrorResponse, SuccessResponse } from '../dto/response.dto';

interface ApiResponseConfig {
  status: number;
  description: string;
  type?: Type<any>;
  isArray?: boolean;
  contentType?: string;
  schema?: {
    [s: string]: any;
  };
  headers?: HeadersObject;
}

function buildValidationErrorSchema(dto: Type<any>): SchemaObject {
  const metadata = getMetadataStorage();
  const targetMetadata = metadata.getTargetValidationMetadatas(
    dto,
    '',
    false,
    false,
  );

  const fields = new Set(targetMetadata.map((m) => m.propertyName));

  const properties: Record<string, SchemaObject> = {};
  const example: Record<string, string[]> = {};

  for (const field of fields) {
    properties[field] = {
      type: 'array',
      items: { type: 'string' },
      example: [`${field} must be valid`],
    };
    example[field] = [`${field} must be valid`];
  }

  return {
    type: 'object',
    properties,
    additionalProperties: false,
    example: example,
  };
}

function isUserDefinedClass(paramType: unknown): paramType is Type<unknown> {
  const primitiveWrappers = [String, Number, Boolean, Array, Object] as const;

  return (
    typeof paramType === 'function' &&
    paramType.prototype !== undefined &&
    Object.getPrototypeOf(paramType.prototype) !== null &&
    !primitiveWrappers.includes(paramType as (typeof primitiveWrappers)[number])
  );
}

export function ApiResponseTypes(
  responses: ApiResponseConfig[],
): MethodDecorator & ClassDecorator {
  return (target: any, propertyKey?: string | symbol, descriptor?: any) => {
    const decorators: Array<MethodDecorator | ClassDecorator> = [];

    const paramTypes = (Reflect.getMetadata(
      'design:paramtypes',
      target as object,
      propertyKey!,
    ) ?? []) as Type<unknown>[];

    const bodyType = paramTypes.find(isUserDefinedClass) ?? Object;

    const allTypes = responses
      .map((r) => r.type)
      .filter((t): t is Type<any> => !!t);
    decorators.push(
      ApiExtraModels(SuccessResponse, ErrorResponse, ...allTypes),
    );

    for (const {
      status,
      description,
      type,
      isArray,
      contentType,
      schema,
      headers,
    } of responses) {
      const isSuccess = status >= 200 && status < 300;

      if (contentType) {
        decorators.push(
          ApiResponse({
            status,
            description,
            content: {
              [contentType]: { schema },
            },
            headers,
          }),
        );
      } else {
        const schema =
          status === 400
            ? {
                allOf: [
                  { $ref: getSchemaPath(ErrorResponse) },
                  {
                    properties: {
                      status: { type: 'number', example: status },
                      message: { type: 'string', example: description },
                      error: buildValidationErrorSchema(bodyType),
                    },
                  },
                ],
              }
            : {
                allOf: [
                  {
                    $ref: getSchemaPath(
                      isSuccess ? SuccessResponse : ErrorResponse,
                    ),
                  },
                  {
                    properties: {
                      status: { type: 'number', example: status },
                      message: { type: 'string', example: description },
                      ...(isSuccess
                        ? {
                            data: isArray
                              ? {
                                  type: 'array',
                                  items: { $ref: getSchemaPath(type!) },
                                }
                              : { $ref: getSchemaPath(type!) },
                          }
                        : { error: { $ref: getSchemaPath(type!) } }),
                    },
                  },
                ],
              };

        decorators.push(
          ApiResponse({
            status,
            description,
            schema,
          }),
        );
      }
    }

    applyDecorators(...decorators)(
      target,
      propertyKey,
      descriptor as PropertyDescriptor,
    );
  };
}

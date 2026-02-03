import {
  ArgumentMetadata,
  BadRequestException,
  Injectable,
  PipeTransform,
  Type,
} from '@nestjs/common';
import { validate, ValidatorOptions, ValidationError } from 'class-validator';
import { plainToInstance, ClassTransformOptions } from 'class-transformer';

export interface CustomValidationPipeOptions {
  transform?: boolean;
  whitelist?: boolean;
  forbidNonWhitelisted?: boolean;
  transformOptions?: ClassTransformOptions;
  validatorOptions?: ValidatorOptions;
}

@Injectable()
export class CustomValidationPipe implements PipeTransform {
  constructor(private options: CustomValidationPipeOptions = {}) {}

  async transform(value: any, metadata: ArgumentMetadata): Promise<any> {
    const { metatype } = metadata;

    if (!metatype || !this.toValidate(metatype)) {
      return value;
    }

    const entity = plainToInstance(
      metatype,
      value,
      this.options.transformOptions,
    ) as object;

    this.hydrateNestedObjects(entity, metatype);

    const errors = await validate(entity, {
      whitelist: this.options.whitelist,
      forbidNonWhitelisted: this.options.forbidNonWhitelisted,
      ...this.options.validatorOptions,
    });

    if (errors.length > 0) {
      throw new BadRequestException({
        error: this.formatErrors(errors),
        message: 'Validation failed',
      });
    }

    return this.options.transform ? entity : value;
  }

  private hydrateNestedObjects(obj: object, metatype: Type<any>): void {
    if (!obj || typeof obj !== 'object') return;

    for (const key in obj) {
      if (!Object.prototype.hasOwnProperty.call(obj, key)) {
        continue;
      }
      const propertyType: unknown = Reflect.getMetadata(
        'design:type',
        metatype.prototype as object,
        key,
      );

      if (propertyType && this.toValidate(propertyType)) {
        if (obj[key] === null || obj[key] === undefined) {
          try {
            obj[key] = new (propertyType as Type<unknown>)();
          } catch {
            // not a class
          }
        }

        this.hydrateNestedObjects(
          obj[key] as Record<string, any>,
          propertyType as Type<any>,
        );
      }
    }
  }

  private formatErrors(errors: ValidationError[]): Record<string, string[]> {
    const result: Record<string, string[]> = {};

    const flatten = (err: ValidationError, path: string = ''): void => {
      const property = err.property;
      const fieldPath = property
        ? path
          ? `${path}.${property}`
          : property
        : path;

      if (err.constraints) {
        if (fieldPath) {
          result[fieldPath] = Object.values(err.constraints);
        }
      }

      if (err.children && err.children.length > 0) {
        err.children.forEach((child: ValidationError) =>
          flatten(child, fieldPath),
        );
      }
    };

    errors.forEach((err) => flatten(err));

    return result;
  }

  private toValidate(metatype: any): boolean {
    const primitiveTypes: any[] = [String, Boolean, Number, Array, Object];
    return !primitiveTypes.includes(metatype);
  }
}

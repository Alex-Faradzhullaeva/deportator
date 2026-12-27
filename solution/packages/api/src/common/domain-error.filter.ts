import { Catch, HttpStatus, type ExceptionFilter } from "@nestjs/common";
import type { ArgumentsHost } from "@nestjs/common";
import type { Response } from "express";
import { DomainError } from "./domain-error.js";

@Catch(DomainError)
export class DomainErrorFilter implements ExceptionFilter {
  catch(exception: DomainError, host: ArgumentsHost): void {
    const response = host.switchToHttp().getResponse<Response>();
    response.status(HttpStatus.BAD_REQUEST).json({
      code: exception.code,
      message: exception.message,
      statusCode: HttpStatus.BAD_REQUEST,
      ...exception.details,
    });
  }
}

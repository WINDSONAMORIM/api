import { ResponseAPI, ValidationIssue } from "../types/responseAPI.js";

export const success = <T>(data: T, message = "Sucesso"): ResponseAPI<T> => ({
  statusCode: 200,
  success: true,
  message,
  data,
});

export const error = (message: string, statusCode = 500): ResponseAPI<null> => ({
  statusCode,
  success: false,
  message,
  data: null,
}); 

export const validationError = (issues: ValidationIssue[], message = "Erros de validação"): ResponseAPI<ValidationIssue[]> => ({
  statusCode: 400,
  success: false,
  message,
  data: issues,
});

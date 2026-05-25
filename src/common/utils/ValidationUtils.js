/**
 * ValidationUtils - Clase de utilidades para operaciones de validación
 * Todos los métodos son estáticos y manejan entradas inválidas de forma segura
 */
export class ValidationUtils {
  /**
   * Verifica si un valor es requerido (no vacío, null, undefined, o solo espacios)
   * @param {any} value - El valor a verificar
   * @returns {boolean} - Verdadero si requerido, falso de lo contrario
   */
  static isRequired(value) {
    if (value === null || value === undefined) return false;
    if (typeof value === 'string') return value.trim().length > 0;
    if (typeof value === 'number') return !isNaN(value);
    return true; // para otros tipos, considera truthy como requerido
  }

  /**
   * Verifica si un valor es un formato de email válido
   * @param {string} value - El string de email a validar
   * @returns {boolean} - Verdadero si email válido, falso de lo contrario
   */
  static isEmail(value) {
    if (typeof value !== 'string') return false;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(value.trim());
  }

  /**
   * Verifica si un string tiene longitud mínima
   * @param {string} value - El string a verificar
   * @param {number} min - Longitud mínima
   * @returns {boolean} - Verdadero si cumple longitud mínima, falso de lo contrario
   */
  static minLength(value, min) {
    if (typeof value !== 'string' || typeof min !== 'number') return false;
    return value.trim().length >= min;
  }

  /**
   * Verifica si un string tiene longitud máxima
   * @param {string} value - El string a verificar
   * @param {number} max - Longitud máxima
   * @returns {boolean} - Verdadero si dentro de longitud máxima, falso de lo contrario
   */
  static maxLength(value, max) {
    if (typeof value !== 'string' || typeof max !== 'number') return false;
    return value.trim().length <= max;
  }

  /**
   * Verifica si un valor es un número de teléfono válido (validación básica)
   * @param {string} value - El string de teléfono a validar
   * @param {string} country - Código de país (opcional, para extensión futura)
   * @returns {boolean} - Verdadero si teléfono válido, falso de lo contrario
   */
  static isPhone(value, country = 'GT') {
    if (typeof value !== 'string') return false;
    // Regex básico para teléfono de Guatemala
    const phoneRegex = /^\+?502?\s?\d{4}[\s\-]?\d{4}$/;
    return phoneRegex.test(value.trim());
  }
}
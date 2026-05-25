/**
 * NumberUtils - Clase de utilidades para operaciones de manipulación de números
 * Todos los métodos son estáticos y manejan entradas inválidas de forma segura
 */
export class NumberUtils {
  static DEFAULT_LOCALE = 'es-GT';
  static DEFAULT_CURRENCY = 'GTQ';

  /**
   * Formatea un número como moneda
   * @param {number} value - El número a formatear
   * @param {string} currency - Código de moneda (por defecto: GTQ)
   * @param {string} locale - Locale para formateo (por defecto: es-GT)
   * @returns {string} - String de moneda formateada o '0' si inválido
   */
  static formatCurrency(value, currency = this.DEFAULT_CURRENCY, locale = this.DEFAULT_LOCALE) {
    const num = this._parseNumber(value);
    if (num === null) return '0';
    try {
      return new Intl.NumberFormat(locale, { style: 'currency', currency }).format(num);
    } catch {
      return num.toString();
    }
  }

  /**
   * Formatea un número como porcentaje
   * @param {number} value - El número a formatear (como decimal, ej., 0.25 para 25%)
   * @param {number} decimals - Número de decimales (por defecto: 0)
   * @returns {string} - String de porcentaje formateado o '0%' si inválido
   */
  static formatPercent(value, decimals = 0) {
    const num = this._parseNumber(value);
    if (num === null) return '0%';
    try {
      return new Intl.NumberFormat(this.DEFAULT_LOCALE, {
        style: 'percent',
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals
      }).format(num);
    } catch {
      return `${Math.round(num * 100)}%`;
    }
  }

  /**
   * Redondea un número a decimales especificados
   * @param {number} value - El número a redondear
   * @param {number} decimals - Número de decimales (por defecto: 0)
   * @returns {number} - Número redondeado o 0 si inválido
   */
  static round(value, decimals = 0) {
    const num = this._parseNumber(value);
    if (num === null) return 0;
    const factor = Math.pow(10, decimals);
    return Math.round(num * factor) / factor;
  }

  /**
   * Parsea un número de forma segura
   * @private
   * @param {any} value - El valor a parsear
   * @returns {number|null} - Número parseado o null si inválido
   */
  static _parseNumber(value) {
    if (typeof value === 'number' && !isNaN(value)) return value;
    if (typeof value === 'string') {
      const num = parseFloat(value);
      return !isNaN(num) ? num : null;
    }
    return null;
  }
}
/**
 * DateUtils - Clase de utilidades para operaciones de manipulación de fechas
 * Todos los métodos son estáticos y manejan entradas inválidas de forma segura
 */
export class DateUtils {
  static DEFAULT_LOCALE = 'es-GT';

  /**
   * Formatea una fecha según locale y opciones
   * @param {Date|string|number} date - La fecha a formatear
   * @param {string} locale - Locale para formateo (por defecto: es-GT)
   * @param {object} options - Opciones de Intl.DateTimeFormat
   * @returns {string} - String de fecha formateada o string vacío si inválida
   */
  static format(date, locale = this.DEFAULT_LOCALE, options = {}) {
    const d = this._parseDate(date);
    if (!d) return '';
    try {
      return new Intl.DateTimeFormat(locale, options).format(d);
    } catch {
      return '';
    }
  }

  /**
   * Verifica si una fecha es válida
   * @param {Date|string|number} date - La fecha a verificar
   * @returns {boolean} - Verdadero si válida, falso de lo contrario
   */
  static isValid(date) {
    return this._parseDate(date) !== null;
  }

  /**
   * Convierte una fecha a string ISO
   * @param {Date|string|number} date - La fecha a convertir
   * @returns {string} - String ISO o string vacío si inválida
   */
  static toIso(date) {
    const d = this._parseDate(date);
    return d ? d.toISOString() : '';
  }

  /**
   * Verifica si fecha a es anterior a fecha b
   * @param {Date|string|number} a - Primera fecha
   * @param {Date|string|number} b - Segunda fecha
   * @returns {boolean} - Verdadero si a es anterior a b, falso de lo contrario o si inválida
   */
  static isBefore(a, b) {
    const dateA = this._parseDate(a);
    const dateB = this._parseDate(b);
    if (!dateA || !dateB) return false;
    return dateA < dateB;
  }

  /**
   * Verifica si fecha a es posterior a fecha b
   * @param {Date|string|number} a - Primera fecha
   * @param {Date|string|number} b - Segunda fecha
   * @returns {boolean} - Verdadero si a es posterior a b, falso de lo contrario o si inválida
   */
  static isAfter(a, b) {
    const dateA = this._parseDate(a);
    const dateB = this._parseDate(b);
    if (!dateA || !dateB) return false;
    return dateA > dateB;
  }

  /**
   * Parsea una fecha de forma segura
   * @private
   * @param {Date|string|number} date - La fecha a parsear
   * @returns {Date|null} - Fecha parseada o null si inválida
   */
  static _parseDate(date) {
    if (date instanceof Date && !isNaN(date)) return date;
    if (typeof date === 'string' || typeof date === 'number') {
      const d = new Date(date);
      return !isNaN(d) ? d : null;
    }
    return null;
  }
}
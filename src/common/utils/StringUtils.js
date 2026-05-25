/**
 * StringUtils - Clase de utilidades para operaciones de manipulación de strings
 * Todos los métodos son estáticos y manejan entradas null/undefined de forma segura
 */
export class StringUtils {
  /**
   * Capitaliza la primera letra de un string
   * @param {string} value - El string de entrada
   * @returns {string} - El string capitalizado o string vacío si entrada inválida
   */
  static capitalize(value) {
    if (typeof value !== 'string' || !value) return '';
    return value.charAt(0).toUpperCase() + value.slice(1).toLowerCase();
  }

  /**
   * Convierte un string a caso título (capitaliza cada palabra)
   * @param {string} value - El string de entrada
   * @returns {string} - El string en caso título o string vacío si entrada inválida
   */
  static toTitleCase(value) {
    if (typeof value !== 'string' || !value) return '';
    return value.toLowerCase().replace(/\b\w/g, l => l.toUpperCase());
  }

  /**
   * Trunca un string a una longitud máxima, opcionalmente añadiendo un sufijo
   * @param {string} value - El string de entrada
   * @param {number} max - Longitud máxima
   * @param {string} suffix - Sufijo a añadir si se trunca (por defecto: '...')
   * @returns {string} - El string truncado o string vacío si entrada inválida
   */
  static truncate(value, max, suffix = '...') {
    if (typeof value !== 'string' || !value || typeof max !== 'number' || max <= 0) return '';
    if (value.length <= max) return value;
    return value.slice(0, max - suffix.length) + suffix;
  }

  /**
   * Normaliza espacios en un string (recorta y elimina espacios extra)
   * @param {string} value - El string de entrada
   * @returns {string} - El string normalizado o string vacío si entrada inválida
   */
  static normalizeSpaces(value) {
    if (typeof value !== 'string') return '';
    return value.trim().replace(/\s+/g, ' ');
  }
}
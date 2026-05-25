/**
 * UrlUtils - Clase de utilidades para operaciones de manipulación de URLs
 * Todos los métodos son estáticos y manejan entradas inválidas de forma segura
 */
export class UrlUtils {
  /**
   * Construye un string de query a partir de un objeto de parámetros
   * @param {object} params - Objeto con parámetros de query
   * @returns {string} - String de query o string vacío si inválido
   */
  static buildQuery(params) {
    if (!params || typeof params !== 'object') return '';
    const filtered = Object.entries(params)
      .filter(([key, value]) => key && value !== undefined && value !== null)
      .map(([key, value]) => `${encodeURIComponent(key)}=${encodeURIComponent(value)}`);
    return filtered.join('&');
  }

  /**
   * Parsea un string de query en un objeto
   * @param {string} search - String de query (con o sin ?)
   * @returns {object} - Objeto de parámetros parseados
   */
  static parseQuery(search) {
    if (typeof search !== 'string') return {};
    const query = search.startsWith('?') ? search.slice(1) : search;
    const params = {};
    query.split('&').forEach(pair => {
      const [key, value] = pair.split('=');
      if (key) {
        params[decodeURIComponent(key)] = value ? decodeURIComponent(value) : '';
      }
    });
    return params;
  }

  /**
   * Une una URL base con un path, evitando dobles slashes
   * @param {string} base - URL base
   * @param {string} path - Path a unir
   * @returns {string} - URL unida o string vacío si inválida
   */
  static join(base, path) {
    if (typeof base !== 'string' || typeof path !== 'string') return '';
    const baseTrimmed = base.replace(/\/$/, '');
    const pathTrimmed = path.replace(/^\//, '');
    return `${baseTrimmed}/${pathTrimmed}`;
  }

  /**
   * Añade o reemplaza parámetros de query en una URL
   * @param {string} url - URL base
   * @param {object} params - Parámetros a añadir/reemplazar
   * @returns {string} - URL con parámetros de query o URL original si inválida
   */
  static withQuery(url, params) {
    if (typeof url !== 'string') return '';
    const [base, existingQuery] = url.split('?');
    const existingParams = existingQuery ? this.parseQuery(existingQuery) : {};
    const newParams = { ...existingParams, ...params };
    const query = this.buildQuery(newParams);
    return query ? `${base}?${query}` : base;
  }
}
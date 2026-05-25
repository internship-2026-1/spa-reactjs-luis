/**
 * LocalStorageService - Servicio para operaciones de localStorage con namespace y serialización
 */

// Objeto global para cachear datos en memoria
const __localStorageCache = {};

export class LocalStorageService {
  static NAMESPACE = 'spa-reactjs-luis:';

  /**
   * Establece un valor en localStorage con serialización JSON automática
   * @param {string} key - La clave
   * @param {any} value - El valor a guardar
   */
  static set(key, value) {
    try {
      const serialized = JSON.stringify(value);
      const fullKey = `${this.NAMESPACE}${key}`;
      // Actualizar caché global
      __localStorageCache[fullKey] = value;
      localStorage.setItem(fullKey, serialized);
    } catch (error) {
      console.error('Error guardando en localStorage:', error);
    }
  }

  /**
   * Obtiene un valor de localStorage con parseo JSON automático
   * @param {string} key - La clave
   * @param {any} fallback - Valor de respaldo si clave no encontrada o inválida
   * @returns {any} El valor parseado o respaldo
   */
  static get(key, fallback = null) {
    try {
      const fullKey = `${this.NAMESPACE}${key}`;
      // Verificar si existe en caché global primero
      if (fullKey in __localStorageCache) {
        return __localStorageCache[fullKey];
      }
      const item = localStorage.getItem(fullKey);
      if (item === null) return fallback;
      const parsed = JSON.parse(item);
      // Guardar en caché
      __localStorageCache[fullKey] = parsed;
      return parsed;
    } catch (error) {
      console.error('Error leyendo de localStorage:', error);
      return fallback;
    }
  }

  /**
   * Remueve un valor de localStorage
   * @param {string} key - La clave a remover
   */
  static remove(key) {
    try {
      const fullKey = `${this.NAMESPACE}${key}`;
      // Remover del caché global
      delete __localStorageCache[fullKey];
      localStorage.removeItem(fullKey);
    } catch (error) {
      console.error('Error removiendo de localStorage:', error);
    }
  }

  /**
   * Limpia todos los datos relacionados con la app de localStorage
   */
  static clearAppData() {
    try {
      const keys = Object.keys(localStorage);
      keys.forEach(key => {
        if (key.startsWith(this.NAMESPACE)) {
          // Remover del caché global
          delete __localStorageCache[key];
          localStorage.removeItem(key);
        }
      });
    } catch (error) {
      console.error('Error limpiando datos de app de localStorage:', error);
    }
  }

  /**
   * Obtiene el objeto global de caché
   * @returns {Object} El caché global
   */
  static getGlobalCache() {
    return __localStorageCache;
  }
} 
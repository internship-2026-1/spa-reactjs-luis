/**
 * SessionStorageService - Servicio para operaciones de sessionStorage con namespace y serialización
 */

// Objeto global para cachear datos en memoria
const __sessionStorageCache = {};

export class SessionStorageService {
  static NAMESPACE = 'spa-reactjs-luis:';

  /**
   * Establece un valor en sessionStorage con serialización JSON automática
   * @param {string} key - La clave
   * @param {any} value - El valor a guardar
   */
  static set(key, value) {
    try {
      const serialized = JSON.stringify(value);
      const fullKey = `${this.NAMESPACE}${key}`;
      // Actualizar caché global
      __sessionStorageCache[fullKey] = value;
      sessionStorage.setItem(fullKey, serialized);
    } catch (error) {
      console.error('Error guardando en sessionStorage:', error);
    }
  }

  /**
   * Obtiene un valor de sessionStorage con parseo JSON automático
   * @param {string} key - La clave
   * @param {any} fallback - Valor de respaldo si clave no encontrada o inválida
   * @returns {any} El valor parseado o respaldo
   */
  static get(key, fallback = null) {
    try {
      const fullKey = `${this.NAMESPACE}${key}`;
      // Verificar si existe en caché global primero
      if (fullKey in __sessionStorageCache) {
        return __sessionStorageCache[fullKey];
      }
      const item = sessionStorage.getItem(fullKey);
      if (item === null) return fallback;
      const parsed = JSON.parse(item);
      // Guardar en caché
      __sessionStorageCache[fullKey] = parsed;
      return parsed;
    } catch (error) {
      console.error('Error leyendo de sessionStorage:', error);
      return fallback;
    }
  }

  /**
   * Remueve un valor de sessionStorage
   * @param {string} key - La clave a remover
   */
  static remove(key) {
    try {
      const fullKey = `${this.NAMESPACE}${key}`;
      // Remover del caché global
      delete __sessionStorageCache[fullKey];
      sessionStorage.removeItem(fullKey);
    } catch (error) {
      console.error('Error removiendo de sessionStorage:', error);
    }
  }

  /**
   * Limpia todos los datos relacionados con la app de sessionStorage
   */
  static clearAppData() {
    try {
      const keys = Object.keys(sessionStorage);
      keys.forEach(key => {
        if (key.startsWith(this.NAMESPACE)) {
          // Remover del caché global
          delete __sessionStorageCache[key];
          sessionStorage.removeItem(key);
        }
      });
    } catch (error) {
      console.error('Error limpiando datos de app de sessionStorage:', error);
    }
  }

  /**
   * Obtiene el objeto global de caché
   * @returns {Object} El caché global
   */
  static getGlobalCache() {
    return __sessionStorageCache;
  }
}
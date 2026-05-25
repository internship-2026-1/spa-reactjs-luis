import config from '../config/index.js'
import { LocalStorageService } from './LocalStorageService.js'

/**
 * APIService - Servicio Singleton para comunicación con API
 * Maneja requests HTTP con cabeceras automáticas y configuración
 */
export class APIService {
  static #instance = null

  constructor() {
    if (APIService.#instance) {
      throw new Error('APIService es un singleton. Usa APIService.getInstance()')
    }
    this.baseURL = config.apiUrl
    this.timeout = 5000 // Timeout por defecto en ms
    APIService.#instance = this
  }

  /**
   * Obtiene la instancia singleton
   * @returns {APIService} La instancia singleton
   */
  static getInstance() {
    if (!APIService.#instance) {
      APIService.#instance = new APIService()
    }
    return APIService.#instance
  }

  /**
   * Construye cabeceras para requests
   * @param {object} customHeaders - Headers personalizados adicionales
   * @returns {object} Objeto de cabeceras
   */
  #buildHeaders(customHeaders = {}) {
    const headers = {
      'Content-Type': 'application/json',
      'x-api-key': import.meta.env.VITE_API_KEY || 'test-key',
      // Incluimos x-origin para compatibilidad con el backend
      'x-origin': import.meta.env.VITE_ORIGIN || (typeof window !== 'undefined' ? window.location.origin : ''),
      Origin: import.meta.env.VITE_ORIGIN || (typeof window !== 'undefined' ? window.location.origin : '')
    }

    // Usar access_token en lugar de auth_token para JWT
    const accessToken = LocalStorageService.get('access_token')
    if (accessToken) {
      headers.Authorization = `Bearer ${accessToken}`
    }

    // Agregar headers personalizados
    return { ...headers, ...customHeaders }
  }

  /**
   * Hace un request HTTP
   * @param {string} method - Método HTTP
   * @param {string} endpoint - Endpoint de API
   * @param {object} options - Opciones de request (body, params, etc.)
   * @returns {Promise} Promesa de respuesta
   */
  async #request(method, endpoint, options = {}) {
    const { headers: customHeaders = {}, ...requestOptions } = options
    const url = `${this.baseURL}${endpoint}`;
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), this.timeout);

    try {
      const response = await fetch(url, {
        method,
        headers: {
          ...this.#buildHeaders(),
          ...customHeaders,
        },
        signal: controller.signal,
        ...requestOptions,
      });

      clearTimeout(timeoutId);

      const data = await response.json();

      if (!response.ok) {
        const error = new Error(`HTTP ${response.status}: ${response.statusText}`);
        error.response = { status: response.status, data };
        throw error;
      }

      return data;
    } catch (error) {
      clearTimeout(timeoutId);
      if (error.name === 'AbortError') {
        throw new Error('Timeout del request');
      }
      throw error;
    }
  }

  /**
   * Request GET
   * @param {string} endpoint - Endpoint de API
   * @param {object} params - Parámetros de query
   * @param {object} customHeaders - Headers personalizados adicionales
   * @returns {Promise}
   */
  async get(endpoint, params = {}, customHeaders = {}) {
    const queryString = new URLSearchParams(params).toString();
    const url = queryString ? `${endpoint}?${queryString}` : endpoint;
    
    // Pasar los headers dentro del objeto options
    return this.#request('GET', url, { 
      headers: customHeaders 
    });
  }

  /**
   * Request POST
   * @param {string} endpoint - Endpoint de API
   * @param {object} body - Cuerpo del request
   * @returns {Promise}
   */
  async post(endpoint, body = {}, options = {}) {
    return this.#request('POST', endpoint, {
      body: JSON.stringify(body),
      ...options,
    });
  }

  /**
   * Request PUT
   * @param {string} endpoint - Endpoint de API
   * @param {object} body - Cuerpo del request
   * @returns {Promise}
   */
  async put(endpoint, body = {}) {
    return this.#request('PUT', endpoint, {
      body: JSON.stringify(body)
    });
  }

  /**
   * Request PATCH
   * @param {string} endpoint - Endpoint de API
   * @param {object} body - Cuerpo del request
   * @returns {Promise}
   */
  async patch(endpoint, body = {}) {
    return this.#request('PATCH', endpoint, {
      body: JSON.stringify(body)
    });
  }

  /**
   * Request DELETE
   * @param {string} endpoint - Endpoint de API
   * @returns {Promise}
   */
  async delete(endpoint) {
    return this.#request('DELETE', endpoint);
  }
}

export const apiService = APIService.getInstance();
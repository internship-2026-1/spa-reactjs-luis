/**
 * selectRoleRedirect
 * Returns the dashboard route for the given role.
 * @param {string} role - The authenticated user's role ('admin' | 'cliente' | 'empresa')
 * @returns {string} - A valid route string starting with '/'
 */
export function selectRoleRedirect(role) {
  const routes = {
    admin: '/dashboard',
    cliente: '/dashboard',
    empresa: '/dashboard',
  }

  return Object.hasOwn(routes, role) ? routes[role] : '/'
}

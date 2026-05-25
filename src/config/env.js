const requiredEnvVars = [
  'VITE_APP_TITLE',
  'VITE_APP_ENV',
  'VITE_API_URL'
]

function validateEnv() {
  const missing = requiredEnvVars.filter((key) => !import.meta.env[key])
  if (missing.length > 0) {
    throw new Error(
      `Missing required environment variables:\n${missing
        .map((key) => `- ${key}`)
        .join('\n')}`
    )
  }
}

validateEnv()

const config = {
  appTitle: import.meta.env.VITE_APP_TITLE,
  appEnv: import.meta.env.VITE_APP_ENV,
  apiUrl: import.meta.env.VITE_API_URL,
  isProduction: import.meta.env.MODE === 'production',
}

export default config

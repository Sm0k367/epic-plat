import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const logsDir = path.join(__dirname, '../logs')

// Create logs directory if it doesn't exist
if (!fs.existsSync(logsDir)) {
  fs.mkdirSync(logsDir, { recursive: true })
}

const getTimestamp = () => {
  return new Date().toISOString()
}

const formatLog = (level, message, data = {}) => {
  return JSON.stringify({
    timestamp: getTimestamp(),
    level,
    message,
    ...data,
  })
}

export const logger = {
  info: (message, data = {}) => {
    const log = formatLog('INFO', message, data)
    console.log(log)
    fs.appendFileSync(path.join(logsDir, 'info.log'), log + '\n')
  },

  error: (message, data = {}) => {
    const log = formatLog('ERROR', message, data)
    console.error(log)
    fs.appendFileSync(path.join(logsDir, 'error.log'), log + '\n')
  },

  warn: (message, data = {}) => {
    const log = formatLog('WARN', message, data)
    console.warn(log)
    fs.appendFileSync(path.join(logsDir, 'warn.log'), log + '\n')
  },

  debug: (message, data = {}) => {
    if (process.env.NODE_ENV === 'development') {
      const log = formatLog('DEBUG', message, data)
      console.log(log)
      fs.appendFileSync(path.join(logsDir, 'debug.log'), log + '\n')
    }
  },
}

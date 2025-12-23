import Redis from 'ioredis'

let redis = null

export const initializeRedis = async () => {
  try {
    const redisURL = process.env.REDIS_URL || 'redis://localhost:6379'

    redis = new Redis(redisURL, {
      retryStrategy: (times) => {
        const delay = Math.min(times * 50, 2000)
        return delay
      },
      maxRetriesPerRequest: null,
    })

    redis.on('connect', () => {
      console.log('Redis connected')
    })

    redis.on('error', (err) => {
      console.error('Redis error:', err)
    })

    return redis
  } catch (error) {
    console.error('Error initializing Redis:', error)
    throw error
  }
}

export const getRedis = () => {
  if (!redis) {
    throw new Error('Redis not initialized')
  }
  return redis
}

export const closeRedis = async () => {
  if (redis) {
    await redis.quit()
    redis = null
  }
}

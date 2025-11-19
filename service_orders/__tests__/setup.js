process.env.NODE_ENV = 'test';
process.env.DATABASE_URL = process.env.DATABASE_URL || 'postgresql://postgres:password@db:5432/systema_kontrola_dev';
process.env.JWT_SECRET = process.env.JWT_SECRET || 'dev_secret';
process.env.PORT = process.env.PORT || 3002;
process.env.SERVICE_USERS_URL = process.env.SERVICE_USERS_URL || 'http://service_users:3001';





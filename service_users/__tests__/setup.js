process.env.NODE_ENV = 'test';
process.env.DATABASE_URL = process.env.DATABASE_URL || 'postgresql://postgres:password@localhost:5432/systema_kontrola_dev';
process.env.JWT_SECRET = process.env.JWT_SECRET || 'dev_secret';
process.env.PORT = process.env.PORT || 3001;

# Система Контроля - Микросервисный Backend

## 🚀 Быстрый старт

### 1. Запуск проекта

```bash
cd backend
docker-compose up --build
```

Сервисы будут доступны:
- **API Gateway**: http://localhost:3000
- **Service Users**: http://localhost:3001
- **Service Orders**: http://localhost:3002
- **PostgreSQL**: localhost:5432

### 2. Проверка работы

```bash
curl http://localhost:3000/health
```

### 3. Остановка

```bash
docker-compose down
```

---

Все обязательные требования выполнены  
Все задания со звёздочкой выполнены (логи, трассировка, события)  
Реализован 31 тест
Полная документация

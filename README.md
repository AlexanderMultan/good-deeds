# Good Deeds App

Fullstack приложение для ведения списка добрых дел.

## Стек технологий

- **Backend:** TypeScript, NestJS, MongoDB, Docker
- **Frontend:** TypeScript, Next.js, Redux Toolkit, Tailwind CSS

## Функционал

- Регистрация и авторизация через JWT
- CRUD добрых дел
- Поиск пользователей по тегу
- Просмотр списка дел других пользователей

## Запуск проекта

### Требования
- [Docker Desktop](https://www.docker.com/products/docker-desktop/)
- [Node.js 20+](https://nodejs.org/)

### Бэкенд (Docker)

```bash
docker-compose up --build
```

Бэкенд запустится на `http://localhost:3000`

### Фронтенд

```bash
cd frontend
npm install
npm run dev
```

Фронтенд запустится на `http://localhost:3001`

## API Endpoints

### Auth
- `POST /auth/register` — регистрация
- `POST /auth/login` — вход

### Users
- `GET /users/me` — свой профиль
- `GET /users/tag/:tag` — поиск по тегу
- `PUT /users/me` — обновить профиль
- `DELETE /users/me` — удалить аккаунт

### Deeds
- `GET /deeds` — свои дела
- `POST /deeds` — создать дело
- `GET /deeds/user/:userId` — дела пользователя
- `PUT /deeds/:id` — обновить дело
- `DELETE /deeds/:id` — удалить дело
# Настройка домена investradar.alinarayev.com

## DNS записи

Добавь в DNS-панели домена **alinarayev.com**:

| Тип | Имя (Host) | Значение | TTL |
|-----|------------|----------|-----|
| **A** | investradar | 164.92.248.246 | 300 |

Или, если используется формат полного имени:
- **Имя:** investradar.alinarayev.com
- **Тип:** A
- **Значение:** 164.92.248.246

### Опционально (IPv6)

| Тип | Имя | Значение |
|-----|-----|----------|
| **AAAA** | investradar | (если у хостинга есть IPv6) |

---

## После распространения DNS (5–60 минут)

Проверь, что домен указывает на сервер:
```bash
dig investradar.alinarayev.com +short
# Должно вернуть: 164.92.248.246
```

## SSL (HTTPS)

После того как DNS заработает, выполни на сервере:

```bash
ssh root@164.92.248.246
certbot --nginx -d investradar.alinarayev.com
```

Укажи email для уведомлений Let's Encrypt. Certbot настроит HTTPS и редирект с HTTP.

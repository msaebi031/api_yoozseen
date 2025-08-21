# yoozseen API Client

A simple and extensible **Axios-based API client** for interacting with yoozseen API endpoints.  
This wrapper provides convenient methods for **user management**, **product retrieval**, and **order creation**.

---

## 📦 Installation

```bash
npm install axios
```

Then copy the `api.js` file into your project directory.

---

## 🚀 Usage

```js
import Api from "./api.js";

const api = new Api("https://yooz.msaebi.ir/api");

async function main() {
  // Example: Get user by Telegram ID
  const user = await api.getUser(123456);
  console.log(user);

  // Example: Get product list
  const products = await api.getProduct();
  console.log(products);

  // Example: Add an order
  const order = await api.addOrder({
    type: "vpn",
    telegram_id: 123456,
    link: "https://example.com/myvpn",
    count: 1,
    price: 10,
  });
  console.log(order);
}
```

---

## 📚 API Methods

### `constructor(baseURL)`

Creates an instance of the API client.

| Parameter | Type   | Description                   |
| --------- | ------ | ----------------------------- |
| baseURL   | String | The base URL of your backend. |

---

### `getUser(id)`

Fetches user data by Telegram ID.

| Parameter | Type | Description      |
| --------- | ---- | ---------------- |
| id        | Int  | Telegram user ID |

**Returns:** Response containing user data.

---

### `updateUser(id, data)`

Updates user information.

| Parameter | Type   | Description                          |
| --------- | ------ | ------------------------------------ |
| id        | Int    | Telegram user ID                     |
| data      | Object | Fields to update (e.g. `{name: ""}`) |

**Returns:** Success or error message from the server.

---

### `getProduct()`

Fetches the product list.

**Returns:** Response containing available products.

---

### `addOrder({ type, telegram_id, link, count, price })`

Creates a new order for a specific user.

| Field       | Type   | Description                |
| ----------- | ------ | -------------------------- |
| type        | String | Order type (e.g. vpn, app) |
| telegram_id | Int    | Telegram user ID           |
| link        | String | Product/service link       |
| count       | Int    | Quantity of items          |
| price       | Int    | Total order price          |

**Returns:** Result of the order creation process.

---

## 📁 Folder Structure Example

```
project/
│
├── api.js          # Axios-based API wrapper
├── index.js        # Sample usage
└── README.md       # You're here!
```

---

## 🛠️ Adding More Endpoints

You can extend the `Api` class with new methods for additional backend actions — just follow the existing method structure.

---

## 📄 License

MIT – Free for personal and commercial use.

---

## 🌐 Author

Made with ❤️ for **yoozseen** automation.

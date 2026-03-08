DROP TABLE IF EXISTS order_items;
DROP TABLE IF EXISTS orders;
DROP TABLE IF EXISTS products;
DROP TABLE IF EXISTS customers;

CREATE TABLE customers (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  city TEXT NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE TABLE products (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  category TEXT NOT NULL,
  price NUMERIC(10, 2) NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE TABLE orders (
  id SERIAL PRIMARY KEY,
  customer_id INT NOT NULL REFERENCES customers(id),
  order_date DATE NOT NULL,
  status TEXT NOT NULL DEFAULT 'completed',
  created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE TABLE order_items (
  id SERIAL PRIMARY KEY,
  order_id INT NOT NULL REFERENCES orders(id),
  product_id INT NOT NULL REFERENCES products(id),
  quantity INT NOT NULL CHECK (quantity > 0),
  unit_price NUMERIC(10, 2) NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

INSERT INTO customers (name, email, city) VALUES
('Alice Johnson', 'alice@example.com', 'Chicago'),
('Bob Smith', 'bob@example.com', 'New York'),
('Carol Lee', 'carol@example.com', 'Austin'),
('David Kim', 'david@example.com', 'Seattle'),
('Eva Brown', 'eva@example.com', 'San Francisco');

INSERT INTO products (name, category, price) VALUES
('Laptop Pro', 'Electronics', 1299.00),
('Wireless Mouse', 'Electronics', 49.00),
('Standing Desk', 'Furniture', 399.00),
('Office Chair', 'Furniture', 249.00),
('Notebook Pack', 'Stationery', 19.00),
('Water Bottle', 'Lifestyle', 25.00);

INSERT INTO orders (customer_id, order_date, status) VALUES
(1, CURRENT_DATE - INTERVAL '35 days', 'completed'),
(2, CURRENT_DATE - INTERVAL '30 days', 'completed'),
(3, CURRENT_DATE - INTERVAL '25 days', 'completed'),
(4, CURRENT_DATE - INTERVAL '20 days', 'completed'),
(5, CURRENT_DATE - INTERVAL '15 days', 'completed'),
(1, CURRENT_DATE - INTERVAL '10 days', 'completed'),
(2, CURRENT_DATE - INTERVAL '7 days', 'completed'),
(3, CURRENT_DATE - INTERVAL '5 days', 'completed'),
(4, CURRENT_DATE - INTERVAL '3 days', 'completed'),
(5, CURRENT_DATE - INTERVAL '1 days', 'completed');

INSERT INTO order_items (order_id, product_id, quantity, unit_price) VALUES
(1, 1, 1, 1299.00),
(1, 2, 2, 49.00),
(2, 3, 1, 399.00),
(2, 5, 3, 19.00),
(3, 4, 1, 249.00),
(3, 6, 2, 25.00),
(4, 1, 1, 1299.00),
(4, 5, 5, 19.00),
(5, 2, 2, 49.00),
(5, 6, 1, 25.00),
(6, 3, 1, 399.00),
(6, 4, 1, 249.00),
(7, 1, 1, 1299.00),
(7, 2, 1, 49.00),
(8, 5, 10, 19.00),
(8, 6, 2, 25.00),
(9, 4, 2, 249.00),
(10, 3, 1, 399.00),
(10, 2, 3, 49.00);

SET NAMES utf8mb4; -- para que las tildes se guarden bien
USE pedidos_db;

INSERT INTO productos (nombre, precio_cop, stock) VALUES
    ('Arroz 1 kg', 4200, 100),
    ('Aceite 1 L', 9800, 60),
    ('Azúcar 1 kg', 3500, 80),
    ('Café 500 g', 16500, 40),
    ('Panela 1 kg', 5200, 70),
    ('Lentejas 500 g', 3800, 50),
    ('Sal 1 kg', 1900, 5);

INSERT INTO usuarios (nombre, email, password_hash)
VALUES ('Tienda La Esquina', 'tienda@demo.com', '$argon2id$v=19$m=65536,t=3,p=4$KbZbqfPfhvGDgVndeyLFDA$z1tULe6Nvj4yv3DWHMJc0Ow9ElU+mJJYmvF/D6eOJSY');

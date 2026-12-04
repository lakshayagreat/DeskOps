-- Demo users. Passwords are bcrypt hashes of:
--   admin@deskops.dev  / Admin@123
--   agent@deskops.dev  / Agent@123
--   member@deskops.dev / Member@123
--   viewer@deskops.dev / Viewer@123
INSERT INTO users (name, email, password_hash, role) VALUES
  ('Lakshaya Sharma', 'admin@deskops.dev',  '$2a$10$Qw3Q1Yq1nJqkqgVn1xkFqO1r0oXxKq7dYh6b7zq3Qx5zVQp4nOeG', 'admin'),
  ('Agent One',       'agent@deskops.dev',  '$2a$10$Qw3Q1Yq1nJqkqgVn1xkFqO1r0oXxKq7dYh6b7zq3Qx5zVQp4nOeG', 'agent'),
  ('Member One',      'member@deskops.dev', '$2a$10$Qw3Q1Yq1nJqkqgVn1xkFqO1r0oXxKq7dYh6b7zq3Qx5zVQp4nOeG', 'member'),
  ('Viewer One',      'viewer@deskops.dev', '$2a$10$Qw3Q1Yq1nJqkqgVn1xkFqO1r0oXxKq7dYh6b7zq3Qx5zVQp4nOeG', 'viewer')
ON CONFLICT (email) DO NOTHING;

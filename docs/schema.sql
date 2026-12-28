CREATE DATABASE IF NOT EXISTS bfit_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE bfit_db;

CREATE TABLE users (
  user_id INT AUTO_INCREMENT PRIMARY KEY,
  full_name VARCHAR(100) NOT NULL,
  age INT NOT NULL,
  email VARCHAR(100) NOT NULL UNIQUE,
  phone VARCHAR(20) NULL,
  role ENUM('Client', 'Coach', 'Nutritionist', 'Administrator') NOT NULL,
  language ENUM('AR', 'EN') NOT NULL DEFAULT 'AR',
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE accounts (
  account_id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  status ENUM('Pending', 'Active', 'Suspended') NOT NULL DEFAULT 'Pending',
  last_login DATETIME NULL,
  CONSTRAINT fk_accounts_user FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE
);

CREATE TABLE clients (
  client_id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL UNIQUE,
  gender ENUM('Male', 'Female') NULL,
  health_condition TEXT NULL,
  height_cm DECIMAL(5,2) NULL,
  weight_kg DECIMAL(5,2) NULL,
  fitness_level ENUM('Beginner', 'Intermediate', 'Advanced') NULL,
  CONSTRAINT fk_clients_user FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE
);

CREATE TABLE coaches (
  coach_id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL UNIQUE,
  bio TEXT NULL,
  specialization VARCHAR(100) NULL,
  certification_file VARCHAR(255) NOT NULL,
  experience_years INT NULL,
  monthly_price DECIMAL(8,2) NULL,
  yearly_price DECIMAL(8,2) NULL,
  session_price DECIMAL(8,2) NULL,
  CONSTRAINT fk_coaches_user FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE
);

CREATE TABLE nutritionists (
  nutritionist_id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL UNIQUE,
  bio TEXT NULL,
  specialization VARCHAR(100) NULL,
  certification_file VARCHAR(255) NOT NULL,
  experience_years INT NULL,
  monthly_price DECIMAL(8,2) NULL,
  yearly_price DECIMAL(8,2) NULL,
  session_price DECIMAL(8,2) NULL,
  CONSTRAINT fk_nutritionists_user FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE
);

CREATE TABLE subscriptions (
  subscription_id INT AUTO_INCREMENT PRIMARY KEY,
  client_id INT NOT NULL,
  coach_id INT NULL,
  nutritionist_id INT NULL,
  plan_type ENUM('Basic', 'Excellence', 'Rise') NOT NULL,
  start_date DATE NOT NULL,
  end_date DATE NOT NULL,
  status ENUM('Active', 'Expired', 'Cancelled') NOT NULL DEFAULT 'Active',
  CONSTRAINT fk_sub_client FOREIGN KEY (client_id) REFERENCES clients(client_id),
  CONSTRAINT fk_sub_coach FOREIGN KEY (coach_id) REFERENCES coaches(coach_id),
  CONSTRAINT fk_sub_nutritionist FOREIGN KEY (nutritionist_id) REFERENCES nutritionists(nutritionist_id)
);

CREATE TABLE health_goals (
  goal_id INT AUTO_INCREMENT PRIMARY KEY,
  client_id INT NOT NULL,
  goal_type VARCHAR(50) NOT NULL,
  target_weight_kg DECIMAL(5,2) NULL,
  daily_steps_target INT NULL,
  target_date DATE NULL,
  status ENUM('Active', 'Achieved', 'Dropped') NOT NULL DEFAULT 'Active',
  CONSTRAINT fk_goal_client FOREIGN KEY (client_id) REFERENCES clients(client_id)
);
-- Postgres runs this file once on first boot via docker-entrypoint-initdb.d
-- Creates one database per mock service so they stay fully isolated

CREATE DATABASE rover_db_v2;
CREATE DATABASE vader_db_v2;

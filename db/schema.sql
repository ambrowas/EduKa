-- Lightweight star schema for demo analytics.

CREATE TABLE dim_time (
  time_id SERIAL PRIMARY KEY,
  period_start_date DATE NOT NULL,
  year SMALLINT NOT NULL,
  month SMALLINT NOT NULL,
  term SMALLINT,
  school_year VARCHAR(9) NOT NULL,
  period_type VARCHAR(8) NOT NULL CHECK (period_type IN ('MONTH', 'TERM', 'YEAR')),
  period_label VARCHAR(32) NOT NULL,
  UNIQUE (school_year, period_type, year, month, term)
);

CREATE TABLE dim_geo (
  geo_id SERIAL PRIMARY KEY,
  country VARCHAR(64) NOT NULL DEFAULT 'Guinea Ecuatorial',
  province VARCHAR(64) NOT NULL,
  district VARCHAR(64) NOT NULL,
  locality VARCHAR(64),
  UNIQUE (province, district)
);

CREATE TABLE dim_school (
  school_id SERIAL PRIMARY KEY,
  school_code VARCHAR(20) NOT NULL UNIQUE,
  school_name VARCHAR(160) NOT NULL,
  school_type VARCHAR(20) NOT NULL CHECK (school_type IN ('PUBLIC', 'PRIVATE', 'CONFESSIONAL', 'COMMUNITY')),
  education_level VARCHAR(20) NOT NULL CHECK (education_level IN ('PREESCOLAR', 'PRIMARIA', 'SECUNDARIA', 'BACHILLERATO', 'TVET')),
  geo_id INT NOT NULL REFERENCES dim_geo(geo_id),
  is_active BOOLEAN NOT NULL DEFAULT TRUE
);

CREATE TABLE dim_gender (
  gender_id SMALLSERIAL PRIMARY KEY,
  gender VARCHAR(1) NOT NULL UNIQUE CHECK (gender IN ('M', 'F'))
);

CREATE TABLE dim_grade (
  grade_id SERIAL PRIMARY KEY,
  education_level VARCHAR(20) NOT NULL,
  grade_name VARCHAR(10) NOT NULL,
  UNIQUE (education_level, grade_name)
);

CREATE TABLE dim_indicator (
  indicator_id SERIAL PRIMARY KEY,
  indicator_code VARCHAR(64) NOT NULL UNIQUE,
  indicator_name VARCHAR(160) NOT NULL,
  unit VARCHAR(16) NOT NULL CHECK (unit IN ('COUNT', 'PERCENT', 'RATIO')),
  definition TEXT
);

CREATE TABLE fact_stats (
  stat_id BIGSERIAL PRIMARY KEY,
  time_id INT NOT NULL REFERENCES dim_time(time_id),
  school_id INT REFERENCES dim_school(school_id),
  geo_id INT NOT NULL REFERENCES dim_geo(geo_id),
  grade_id INT REFERENCES dim_grade(grade_id),
  gender_id SMALLINT REFERENCES dim_gender(gender_id),
  indicator_id INT NOT NULL REFERENCES dim_indicator(indicator_id),
  value_num NUMERIC(18, 4),
  value_int INT,
  source VARCHAR(64),
  last_updated TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_fact_stats_indicator_time ON fact_stats (indicator_id, time_id);
CREATE INDEX idx_fact_stats_geo ON fact_stats (geo_id);
CREATE INDEX idx_fact_stats_school ON fact_stats (school_id);

-- Demo seed data. Run after schema.sql on an empty database.

SELECT setseed(0.42);

INSERT INTO dim_gender (gender)
VALUES ('M'), ('F');

INSERT INTO dim_geo (country, province, district, locality)
VALUES
  ('Guinea Ecuatorial', 'Nacional', 'Nacional', NULL),
  ('Guinea Ecuatorial', 'Bioko Norte', 'Malabo', NULL),
  ('Guinea Ecuatorial', 'Bioko Norte', 'Baney', NULL),
  ('Guinea Ecuatorial', 'Bioko Norte', 'Rebola', NULL),
  ('Guinea Ecuatorial', 'Litoral', 'Bata', NULL),
  ('Guinea Ecuatorial', 'Litoral', 'Kogo', NULL),
  ('Guinea Ecuatorial', 'Litoral', 'Mbini', NULL),
  ('Guinea Ecuatorial', 'Kie-Ntem', 'Ebibeyin', NULL),
  ('Guinea Ecuatorial', 'Kie-Ntem', 'Mikomeseng', NULL),
  ('Guinea Ecuatorial', 'Kie-Ntem', 'Niefang', NULL),
  ('Guinea Ecuatorial', 'Wele-Nzas', 'Mongomo', NULL),
  ('Guinea Ecuatorial', 'Wele-Nzas', 'Evinayong', NULL),
  ('Guinea Ecuatorial', 'Wele-Nzas', 'Nsork', NULL);

INSERT INTO dim_school (school_code, school_name, school_type, education_level, geo_id, is_active)
SELECT v.school_code, v.school_name, v.school_type, v.education_level, g.geo_id, v.is_active
FROM (
  VALUES
    ('SCH-MAL-01', 'Instituto Nacional Malabo', 'PUBLIC', 'SECUNDARIA', 'Bioko Norte', 'Malabo', TRUE),
    ('SCH-MAL-02', 'Colegio Claret Malabo', 'CONFESSIONAL', 'PRIMARIA', 'Bioko Norte', 'Malabo', TRUE),
    ('SCH-BAN-01', 'Escuela Baney Centro', 'PUBLIC', 'PRIMARIA', 'Bioko Norte', 'Baney', TRUE),
    ('SCH-BAN-02', 'Instituto Baney Norte', 'PUBLIC', 'SECUNDARIA', 'Bioko Norte', 'Baney', TRUE),
    ('SCH-REB-01', 'Colegio Rebola', 'PRIVATE', 'PRIMARIA', 'Bioko Norte', 'Rebola', TRUE),
    ('SCH-REB-02', 'Instituto Rebola Tecnico', 'COMMUNITY', 'TVET', 'Bioko Norte', 'Rebola', TRUE),
    ('SCH-BAT-01', 'Instituto Nacional Bata', 'PUBLIC', 'SECUNDARIA', 'Litoral', 'Bata', TRUE),
    ('SCH-BAT-02', 'Colegio La Salle Bata', 'CONFESSIONAL', 'PRIMARIA', 'Litoral', 'Bata', TRUE),
    ('SCH-KOG-01', 'Escuela Kogo Centro', 'PUBLIC', 'PRIMARIA', 'Litoral', 'Kogo', TRUE),
    ('SCH-KOG-02', 'Instituto Kogo', 'PUBLIC', 'SECUNDARIA', 'Litoral', 'Kogo', TRUE),
    ('SCH-MBI-01', 'Escuela Mbini', 'PUBLIC', 'PRIMARIA', 'Litoral', 'Mbini', TRUE),
    ('SCH-MBI-02', 'Centro Tecnico Mbini', 'COMMUNITY', 'TVET', 'Litoral', 'Mbini', TRUE),
    ('SCH-EBI-01', 'Escuela Publica Ebibeyin', 'PUBLIC', 'PRIMARIA', 'Kie-Ntem', 'Ebibeyin', TRUE),
    ('SCH-EBI-02', 'Instituto Ebibeyin', 'PUBLIC', 'SECUNDARIA', 'Kie-Ntem', 'Ebibeyin', TRUE),
    ('SCH-MIK-01', 'Colegio Mikomeseng', 'PRIVATE', 'PRIMARIA', 'Kie-Ntem', 'Mikomeseng', TRUE),
    ('SCH-MIK-02', 'Instituto Mikomeseng', 'PUBLIC', 'SECUNDARIA', 'Kie-Ntem', 'Mikomeseng', TRUE),
    ('SCH-NIE-01', 'Escuela Niefang', 'PUBLIC', 'PRIMARIA', 'Kie-Ntem', 'Niefang', TRUE),
    ('SCH-NIE-02', 'Instituto Niefang', 'PUBLIC', 'BACHILLERATO', 'Kie-Ntem', 'Niefang', TRUE),
    ('SCH-MON-01', 'Instituto Mongomo', 'PUBLIC', 'SECUNDARIA', 'Wele-Nzas', 'Mongomo', TRUE),
    ('SCH-MON-02', 'Colegio Mongomo', 'PRIVATE', 'PRIMARIA', 'Wele-Nzas', 'Mongomo', TRUE),
    ('SCH-EVI-01', 'Escuela Evinayong Central', 'PUBLIC', 'PRIMARIA', 'Wele-Nzas', 'Evinayong', TRUE),
    ('SCH-EVI-02', 'Instituto Evinayong', 'PUBLIC', 'SECUNDARIA', 'Wele-Nzas', 'Evinayong', TRUE),
    ('SCH-NSO-01', 'Escuela Nsork', 'PUBLIC', 'PRIMARIA', 'Wele-Nzas', 'Nsork', TRUE),
    ('SCH-NSO-02', 'Centro Tecnico Nsork', 'COMMUNITY', 'TVET', 'Wele-Nzas', 'Nsork', TRUE)
) AS v(school_code, school_name, school_type, education_level, province, district, is_active)
JOIN dim_geo g ON g.province = v.province AND g.district = v.district;

INSERT INTO dim_grade (education_level, grade_name)
VALUES
  ('PREESCOLAR', '1'), ('PREESCOLAR', '2'), ('PREESCOLAR', '3'),
  ('PRIMARIA', '1'), ('PRIMARIA', '2'), ('PRIMARIA', '3'), ('PRIMARIA', '4'), ('PRIMARIA', '5'), ('PRIMARIA', '6'),
  ('SECUNDARIA', '1'), ('SECUNDARIA', '2'), ('SECUNDARIA', '3'), ('SECUNDARIA', '4'),
  ('BACHILLERATO', '1'), ('BACHILLERATO', '2'),
  ('TVET', '1'), ('TVET', '2');

INSERT INTO dim_indicator (indicator_code, indicator_name, unit, definition)
VALUES
  ('ENROLLMENT_TOTAL', 'Total enrollment', 'COUNT', 'Total enrolled students for the period.'),
  ('ENROLLMENT_BY_GENDER', 'Enrollment by gender', 'COUNT', 'Enrolled students split by gender.'),
  ('STUDENT_ATTENDANCE_RATE', 'Student attendance rate', 'PERCENT', 'Average student attendance rate for the period.'),
  ('TEACHER_ATTENDANCE_RATE', 'Teacher attendance rate', 'PERCENT', 'Average teacher attendance rate for the period.'),
  ('SCHOOL_DAYS_REPORTED', 'School days reported', 'COUNT', 'Number of school days reported in the period.'),
  ('TEACHERS_ASSIGNED', 'Teachers assigned', 'COUNT', 'Teachers assigned to the school.'),
  ('TEACHER_VACANCIES', 'Teacher vacancies', 'COUNT', 'Estimated teaching vacancies.'),
  ('CLASSROOMS_AVAILABLE', 'Classrooms available', 'COUNT', 'Classrooms available for use.'),
  ('STUDENT_TEACHER_RATIO', 'Student to teacher ratio', 'RATIO', 'Students per teacher.'),
  ('WATER_ACCESS', 'Access to water', 'PERCENT', 'Share of schools with access to water.'),
  ('ELECTRICITY_ACCESS', 'Access to electricity', 'PERCENT', 'Share of schools with access to electricity.'),
  ('INTERNET_ACCESS', 'Access to internet', 'PERCENT', 'Share of schools with internet access.');

INSERT INTO dim_time (period_start_date, year, month, term, school_year, period_type, period_label)
SELECT
  gs::date,
  EXTRACT(YEAR FROM gs)::int,
  EXTRACT(MONTH FROM gs)::int,
  CASE
    WHEN EXTRACT(MONTH FROM gs)::int BETWEEN 9 AND 12 THEN 1
    WHEN EXTRACT(MONTH FROM gs)::int BETWEEN 1 AND 4 THEN 2
    ELSE 3
  END,
  CASE
    WHEN EXTRACT(MONTH FROM gs)::int >= 9 THEN
      EXTRACT(YEAR FROM gs)::int || '-' || (EXTRACT(YEAR FROM gs)::int + 1)
    ELSE
      (EXTRACT(YEAR FROM gs)::int - 1) || '-' || EXTRACT(YEAR FROM gs)::int
  END,
  'MONTH',
  to_char(gs, 'Mon YYYY')
FROM generate_series('2024-09-01'::date, '2026-08-01'::date, interval '1 month') gs;

WITH month_factor AS (
  SELECT time_id, month,
    CASE
      WHEN month IN (9, 10, 11) THEN 1.08
      WHEN month IN (12, 1, 2) THEN 1.04
      WHEN month IN (3, 4, 5) THEN 1.00
      WHEN month IN (6, 7) THEN 0.94
      ELSE 0.97
    END AS factor
  FROM dim_time
  WHERE period_type = 'MONTH'
),
school_base AS (
  SELECT
    s.school_id,
    s.geo_id,
    220 + (ROW_NUMBER() OVER (ORDER BY s.school_id) * 18) AS base_enrollment,
    8 + (ROW_NUMBER() OVER (ORDER BY s.school_id) % 7) AS base_classrooms,
    12 + (ROW_NUMBER() OVER (ORDER BY s.school_id) % 9) AS base_teachers
  FROM dim_school s
)
INSERT INTO fact_stats (time_id, school_id, geo_id, indicator_id, value_int, source, last_updated)
SELECT
  mf.time_id,
  sb.school_id,
  sb.geo_id,
  ind.indicator_id,
  GREATEST(30, ROUND(sb.base_enrollment * mf.factor + (random() * 20 - 10))::int),
  'Demo Seed',
  CURRENT_TIMESTAMP
FROM month_factor mf
CROSS JOIN school_base sb
JOIN dim_indicator ind ON ind.indicator_code = 'ENROLLMENT_TOTAL';

WITH month_factor AS (
  SELECT time_id, month,
    CASE
      WHEN month IN (9, 10, 11) THEN 1.08
      WHEN month IN (12, 1, 2) THEN 1.04
      WHEN month IN (3, 4, 5) THEN 1.00
      WHEN month IN (6, 7) THEN 0.94
      ELSE 0.97
    END AS factor
  FROM dim_time
  WHERE period_type = 'MONTH'
),
school_base AS (
  SELECT
    s.school_id,
    s.geo_id,
    220 + (ROW_NUMBER() OVER (ORDER BY s.school_id) * 18) AS base_enrollment
  FROM dim_school s
)
INSERT INTO fact_stats (time_id, school_id, geo_id, gender_id, indicator_id, value_int, source, last_updated)
SELECT
  mf.time_id,
  sb.school_id,
  sb.geo_id,
  g.gender_id,
  ind.indicator_id,
  GREATEST(
    10,
    ROUND(
      sb.base_enrollment * mf.factor *
      CASE g.gender WHEN 'M' THEN 0.51 ELSE 0.49 END +
      (random() * 8 - 4)
    )::int
  ),
  'Demo Seed',
  CURRENT_TIMESTAMP
FROM month_factor mf
CROSS JOIN school_base sb
CROSS JOIN dim_gender g
JOIN dim_indicator ind ON ind.indicator_code = 'ENROLLMENT_BY_GENDER';

WITH month_factor AS (
  SELECT time_id, month
  FROM dim_time
  WHERE period_type = 'MONTH'
),
school_base AS (
  SELECT s.school_id, s.geo_id
  FROM dim_school s
)
INSERT INTO fact_stats (time_id, school_id, geo_id, indicator_id, value_num, source, last_updated)
SELECT
  mf.time_id,
  sb.school_id,
  sb.geo_id,
  ind.indicator_id,
  ROUND(
    (
      0.78 + random() * 0.18
      - CASE WHEN (sb.school_id % 11 = 0 AND mf.month IN (1, 2)) THEN 0.12 ELSE 0 END
    ) * 100,
    2
  ),
  'Demo Seed',
  CURRENT_TIMESTAMP
FROM month_factor mf
CROSS JOIN school_base sb
JOIN dim_indicator ind ON ind.indicator_code = 'STUDENT_ATTENDANCE_RATE';

WITH month_factor AS (
  SELECT time_id, month
  FROM dim_time
  WHERE period_type = 'MONTH'
),
school_base AS (
  SELECT s.school_id, s.geo_id
  FROM dim_school s
)
INSERT INTO fact_stats (time_id, school_id, geo_id, indicator_id, value_num, source, last_updated)
SELECT
  mf.time_id,
  sb.school_id,
  sb.geo_id,
  ind.indicator_id,
  ROUND(
    (
      0.85 + random() * 0.12
      - CASE WHEN (sb.school_id % 9 = 0 AND mf.month IN (3, 4)) THEN 0.10 ELSE 0 END
    ) * 100,
    2
  ),
  'Demo Seed',
  CURRENT_TIMESTAMP
FROM month_factor mf
CROSS JOIN school_base sb
JOIN dim_indicator ind ON ind.indicator_code = 'TEACHER_ATTENDANCE_RATE';

WITH month_factor AS (
  SELECT time_id, month
  FROM dim_time
  WHERE period_type = 'MONTH'
),
school_base AS (
  SELECT s.school_id, s.geo_id
  FROM dim_school s
)
INSERT INTO fact_stats (time_id, school_id, geo_id, indicator_id, value_int, source, last_updated)
SELECT
  mf.time_id,
  sb.school_id,
  sb.geo_id,
  ind.indicator_id,
  GREATEST(
    16,
    18 + (random() * 5)::int + CASE WHEN mf.month IN (12, 1) THEN -2 ELSE 0 END
  ),
  'Demo Seed',
  CURRENT_TIMESTAMP
FROM month_factor mf
CROSS JOIN school_base sb
JOIN dim_indicator ind ON ind.indicator_code = 'SCHOOL_DAYS_REPORTED';

WITH month_factor AS (
  SELECT time_id
  FROM dim_time
  WHERE period_type = 'MONTH'
),
school_base AS (
  SELECT
    s.school_id,
    s.geo_id,
    12 + (ROW_NUMBER() OVER (ORDER BY s.school_id) % 9) AS base_teachers
  FROM dim_school s
)
INSERT INTO fact_stats (time_id, school_id, geo_id, indicator_id, value_int, source, last_updated)
SELECT
  mf.time_id,
  sb.school_id,
  sb.geo_id,
  ind.indicator_id,
  GREATEST(4, ROUND(sb.base_teachers + (random() * 2 - 1))::int),
  'Demo Seed',
  CURRENT_TIMESTAMP
FROM month_factor mf
CROSS JOIN school_base sb
JOIN dim_indicator ind ON ind.indicator_code = 'TEACHERS_ASSIGNED';

WITH month_factor AS (
  SELECT time_id
  FROM dim_time
  WHERE period_type = 'MONTH'
),
school_base AS (
  SELECT
    s.school_id,
    s.geo_id,
    12 + (ROW_NUMBER() OVER (ORDER BY s.school_id) % 9) AS base_teachers
  FROM dim_school s
)
INSERT INTO fact_stats (time_id, school_id, geo_id, indicator_id, value_int, source, last_updated)
SELECT
  mf.time_id,
  sb.school_id,
  sb.geo_id,
  ind.indicator_id,
  GREATEST(0, ROUND((sb.base_teachers * 0.06) + (random() * 2 - 1))::int),
  'Demo Seed',
  CURRENT_TIMESTAMP
FROM month_factor mf
CROSS JOIN school_base sb
JOIN dim_indicator ind ON ind.indicator_code = 'TEACHER_VACANCIES';

WITH month_factor AS (
  SELECT time_id
  FROM dim_time
  WHERE period_type = 'MONTH'
),
school_base AS (
  SELECT
    s.school_id,
    s.geo_id,
    8 + (ROW_NUMBER() OVER (ORDER BY s.school_id) % 7) AS base_classrooms
  FROM dim_school s
)
INSERT INTO fact_stats (time_id, school_id, geo_id, indicator_id, value_int, source, last_updated)
SELECT
  mf.time_id,
  sb.school_id,
  sb.geo_id,
  ind.indicator_id,
  GREATEST(3, ROUND(sb.base_classrooms + (random() * 2 - 1))::int),
  'Demo Seed',
  CURRENT_TIMESTAMP
FROM month_factor mf
CROSS JOIN school_base sb
JOIN dim_indicator ind ON ind.indicator_code = 'CLASSROOMS_AVAILABLE';

WITH month_factor AS (
  SELECT time_id, month,
    CASE
      WHEN month IN (9, 10, 11) THEN 1.08
      WHEN month IN (12, 1, 2) THEN 1.04
      WHEN month IN (3, 4, 5) THEN 1.00
      WHEN month IN (6, 7) THEN 0.94
      ELSE 0.97
    END AS factor
  FROM dim_time
  WHERE period_type = 'MONTH'
),
school_base AS (
  SELECT
    s.school_id,
    s.geo_id,
    220 + (ROW_NUMBER() OVER (ORDER BY s.school_id) * 18) AS base_enrollment,
    12 + (ROW_NUMBER() OVER (ORDER BY s.school_id) % 9) AS base_teachers
  FROM dim_school s
)
INSERT INTO fact_stats (time_id, school_id, geo_id, indicator_id, value_num, source, last_updated)
SELECT
  mf.time_id,
  sb.school_id,
  sb.geo_id,
  ind.indicator_id,
  ROUND(
    (sb.base_enrollment * mf.factor) / GREATEST(1, sb.base_teachers + (random() * 2 - 1)),
    2
  ),
  'Demo Seed',
  CURRENT_TIMESTAMP
FROM month_factor mf
CROSS JOIN school_base sb
JOIN dim_indicator ind ON ind.indicator_code = 'STUDENT_TEACHER_RATIO';

WITH latest_month AS (
  SELECT time_id
  FROM dim_time
  WHERE period_type = 'MONTH'
  ORDER BY period_start_date DESC
  LIMIT 1
),
school_base AS (
  SELECT s.school_id, s.geo_id
  FROM dim_school s
)
INSERT INTO fact_stats (time_id, school_id, geo_id, indicator_id, value_num, source, last_updated)
SELECT
  lm.time_id,
  sb.school_id,
  sb.geo_id,
  ind.indicator_id,
  ROUND((0.78 + random() * 0.18) * 100, 2),
  'Demo Seed',
  CURRENT_TIMESTAMP
FROM latest_month lm
CROSS JOIN school_base sb
JOIN dim_indicator ind ON ind.indicator_code = 'WATER_ACCESS';

WITH latest_month AS (
  SELECT time_id
  FROM dim_time
  WHERE period_type = 'MONTH'
  ORDER BY period_start_date DESC
  LIMIT 1
),
school_base AS (
  SELECT s.school_id, s.geo_id
  FROM dim_school s
)
INSERT INTO fact_stats (time_id, school_id, geo_id, indicator_id, value_num, source, last_updated)
SELECT
  lm.time_id,
  sb.school_id,
  sb.geo_id,
  ind.indicator_id,
  ROUND((0.70 + random() * 0.25) * 100, 2),
  'Demo Seed',
  CURRENT_TIMESTAMP
FROM latest_month lm
CROSS JOIN school_base sb
JOIN dim_indicator ind ON ind.indicator_code = 'ELECTRICITY_ACCESS';

WITH latest_month AS (
  SELECT time_id
  FROM dim_time
  WHERE period_type = 'MONTH'
  ORDER BY period_start_date DESC
  LIMIT 1
),
school_base AS (
  SELECT s.school_id, s.geo_id
  FROM dim_school s
)
INSERT INTO fact_stats (time_id, school_id, geo_id, indicator_id, value_num, source, last_updated)
SELECT
  lm.time_id,
  sb.school_id,
  sb.geo_id,
  ind.indicator_id,
  ROUND((0.45 + random() * 0.35) * 100, 2),
  'Demo Seed',
  CURRENT_TIMESTAMP
FROM latest_month lm
CROSS JOIN school_base sb
JOIN dim_indicator ind ON ind.indicator_code = 'INTERNET_ACCESS';

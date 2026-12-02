import type {MigrationInterface,QueryRunner} from 'typeorm';
export class CreateContentRegistry1764700000000 implements MigrationInterface{
 name='CreateContentRegistry1764700000000';
 async up(q:QueryRunner){await q.query(`CREATE TABLE eat_content_revision (
   scenario_id VARCHAR(80) NOT NULL, revision INT UNSIGNED NOT NULL,
   content_sha256 CHAR(64) NOT NULL, state VARCHAR(24) NOT NULL DEFAULT 'draft',
   created_at TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
   PRIMARY KEY (scenario_id, revision),
   CONSTRAINT chk_eat_state CHECK (state IN ('draft','in_review','approved','published','withdrawn'))
 ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`)}
 async down(q:QueryRunner){await q.query('DROP TABLE eat_content_revision')}
}

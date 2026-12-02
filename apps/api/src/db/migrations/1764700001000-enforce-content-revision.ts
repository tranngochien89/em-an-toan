import type {MigrationInterface,QueryRunner} from 'typeorm';
export class EnforceContentRevision1764700001000 implements MigrationInterface{
 name='EnforceContentRevision1764700001000';
 async up(q:QueryRunner){await q.query(`ALTER TABLE eat_content_revision
  ADD CONSTRAINT chk_eat_revision_positive CHECK (revision > 0),
  ADD CONSTRAINT chk_eat_sha256 CHECK (content_sha256 COLLATE utf8mb4_bin REGEXP '^[0-9a-f]{64}$'),
  ADD CONSTRAINT chk_eat_scenario_id CHECK (scenario_id COLLATE utf8mb4_bin REGEXP '^[A-Z]+-[0-9]{3}$'),
  ADD CONSTRAINT chk_eat_state_exact CHECK (state COLLATE utf8mb4_bin IN ('draft','in_review','approved','published','withdrawn'))`)}
 async down(q:QueryRunner){await q.query(`ALTER TABLE eat_content_revision
  DROP CONSTRAINT chk_eat_revision_positive,
  DROP CONSTRAINT chk_eat_sha256,
  DROP CONSTRAINT chk_eat_scenario_id,
  DROP CONSTRAINT chk_eat_state_exact`)}
}

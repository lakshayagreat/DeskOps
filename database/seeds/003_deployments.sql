INSERT INTO deployments (environment, version, git_sha, image_tag, status, deployed_by, deployed_at) VALUES
  ('dev', 'v0.1.0', 'a1b2c3d', 'git-a1b2c3d', 'success', 'Lakshaya Sharma', now() - interval '2 days'),
  ('dev', 'v0.1.1', 'e4f5g6h', 'git-e4f5g6h', 'success', 'Lakshaya Sharma', now() - interval '1 day'),
  ('uat', 'v0.1.1', 'e4f5g6h', 'git-e4f5g6h', 'success', 'Lakshaya Sharma', now() - interval '12 hours'),
  ('dev', 'v0.1.2', 'i7j8k9l', 'git-i7j8k9l', 'in_progress', 'Lakshaya Sharma', now() - interval '1 hour');
UPDATE environments SET status='healthy', url='https://dev.deskops.local' WHERE name='dev';
UPDATE environments SET status='healthy', url='https://uat.deskops.local' WHERE name='uat';
UPDATE environments SET status='unknown' WHERE name='prod';

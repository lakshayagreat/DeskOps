INSERT INTO tickets (title, description, status, priority, category, created_by, assigned_to) VALUES
  ('VPN not connecting', 'Cannot establish VPN from home network.', 'open', 'high', 'network', 3, 2),
  ('Laptop overheating', 'Laptop fan is loud and machine is hot.', 'in_progress', 'medium', 'hardware', 3, 2),
  ('Password reset request', 'Need password reset for email account.', 'resolved', 'low', 'access', 3, 2),
  ('Dashboard 500 error', 'Deployment history page throws 500.', 'open', 'critical', 'application', 3, NULL),
  ('Printer offline', 'Office printer not responding.', 'closed', 'low', 'hardware', 3, 2);

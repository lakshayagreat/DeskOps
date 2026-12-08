output "bucket_name" { value = aws_s3_bucket.backups.id }
output "backup_role_arn" { value = aws_iam_role.backup_irsa.arn }

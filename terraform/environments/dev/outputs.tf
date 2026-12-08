output "vpc_id" {
  value = module.networking.vpc_id
}

output "ecr_backend_url" {
  value = module.ecr.repository_urls["backend"]
}

output "ecr_frontend_url" {
  value = module.ecr.repository_urls["frontend"]
}

output "eks_cluster_name" {
  value = module.eks.cluster_name
}

output "eks_cluster_endpoint" {
  value = module.eks.cluster_endpoint
}

output "github_ci_role_arn" {
  value = module.github_oidc.github_ci_role_arn
}

output "fluent_bit_irsa_role_arn" {
  value = module.iam.fluent_bit_irsa_role_arn
}

output "sns_topic_arn" {
  value = module.monitoring.sns_topic_arn
}

output "cloudtrail_trail_arn" {
  value = module.cloudtrail.trail_arn
}
output "cloudtrail_bucket" {
  value = module.cloudtrail.bucket_name
}
output "eventbridge_rule_arn" {
  value = module.eventbridge.rule_arn
}

output "backup_bucket_name" {
  value = module.backups.bucket_name
}
output "backup_role_arn" {
  value = module.backups.backup_role_arn
}

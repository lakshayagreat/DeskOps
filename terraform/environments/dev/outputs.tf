output "vpc_id" {
  value = module.networking.vpc_id
}

output "ecr_backend_url" {
  value = module.ecr.repository_urls["backend"]
}

output "ecr_frontend_url" {
  value = module.ecr.repository_urls["frontend"]
}

output "eks_cluster_role_arn" {
  value = module.iam.eks_cluster_role_arn
}

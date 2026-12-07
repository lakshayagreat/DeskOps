module "networking" {
  source      = "../../modules/networking"
  environment = "dev"
  create_nat  = true # MUST be true to let EKS nodes pull images
}

module "ecr" {
  source      = "../../modules/ecr"
  environment = "dev"
}

module "iam" {
  source      = "../../modules/iam"
  environment = "dev"
}

module "eks" {
  source           = "../../modules/eks"
  environment      = "dev"
  vpc_id           = module.networking.vpc_id
  subnet_ids       = module.networking.private_subnets
  cluster_role_arn = module.iam.eks_cluster_role_arn
  node_role_arn    = module.iam.eks_node_group_role_arn
}

module "github_oidc" {
  source      = "../../modules/github-oidc"
  environment = "dev"
  github_repo = "lakshayagreat/DeskOps"
}

module "monitoring" {
  source      = "../../modules/monitoring"
  environment = "dev"
  alert_email = "pranjulvishwari@gmail.com"   # <-- REPLACE
}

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
  source                  = "../../modules/iam"
  environment             = "dev"
  eks_oidc_issuer         = module.eks.cluster_oidc_issuer
  eks_oidc_provider_arn   = module.eks.oidc_provider_arn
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
  source               = "../../modules/monitoring"
  environment          = "dev"
  alert_email          = "pranjulvishwari@gmail.com"
  log_group_dependency = module.eks.app_log_group
}

module "cloudtrail" {
  source      = "../../modules/cloudtrail"
  environment = "dev"
}

module "eventbridge" {
  source        = "../../modules/eventbridge"
  environment   = "dev"
  sns_topic_arn = module.monitoring.sns_topic_arn
}

module "backups" {
  source                = "../../modules/backups"
  environment           = "dev"
  eks_oidc_issuer       = module.eks.cluster_oidc_issuer
  eks_oidc_provider_arn = module.eks.oidc_provider_arn
}







module "cloudfront" {
  source       = "../../modules/cloudfront"
  nlb_hostname = "a63a0aeada277484aba87ddfbd20b361-1296308755.ap-south-1.elb.amazonaws.com"
}

module "amplify" {
  source       = "../../modules/amplify"
  github_token = var.github_token
  nlb_hostname = "a63a0aeada277484aba87ddfbd20b361-1296308755.ap-south-1.elb.amazonaws.com"
}

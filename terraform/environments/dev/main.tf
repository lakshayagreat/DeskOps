module "networking" {
  source      = "../../modules/networking"
  environment = "dev"
  create_nat  = false
}

module "ecr" {
  source      = "../../modules/ecr"
  environment = "dev"
}

module "iam" {
  source      = "../../modules/iam"
  environment = "dev"
}

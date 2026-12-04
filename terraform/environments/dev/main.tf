module "networking" {
  source      = "../../modules/networking"
  environment = "dev"
  create_nat  = false # Keep false to save money!
}

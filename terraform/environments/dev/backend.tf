terraform {
  backend "s3" {
    bucket         = "deskops-tf-state-078133833497"
    key            = "dev/terraform.tfstate"
    region         = "ap-south-1"
    dynamodb_table = "deskops-tf-lock"
    encrypt        = true
  }
}

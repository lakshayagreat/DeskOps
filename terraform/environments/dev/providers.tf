terraform {
  required_providers {
    aws = { source = "hashicorp/aws", version = "~> 5.0" }
    tls = { source = "hashicorp/tls" }
  }
}

provider "aws" {
  region = "ap-south-1"
}

variable "environment" {
  type = string
}

variable "eks_oidc_issuer" {
  description = "OIDC issuer URL from the EKS cluster"
  type        = string
  default     = ""
}

variable "eks_oidc_provider_arn" {
  description = "OIDC provider ARN from the EKS cluster"
  type        = string
  default     = ""
}

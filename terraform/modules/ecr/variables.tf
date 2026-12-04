variable "environment" {
  type = string
}

variable "repositories" {
  type    = list(string)
  default = ["backend", "frontend"]
}

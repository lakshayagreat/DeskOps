variable "environment" { type = string }
variable "alert_email" { type = string }

variable "log_group_dependency" {
  description = "Reference to the log group resource to ensure proper ordering"
  type        = any
  default     = null
}

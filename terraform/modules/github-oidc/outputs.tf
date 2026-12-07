output "github_ci_role_arn" {
  value = aws_iam_role.github_ci.arn
}

output "github_oidc_provider_arn" {
  value = aws_iam_openid_connect_provider.github.arn
}

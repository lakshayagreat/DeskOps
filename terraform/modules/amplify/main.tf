variable "github_token" { sensitive = true }
variable "nlb_hostname" {}
variable "repo_url" { default = "https://github.com/lakshayagreat/DeskOps" }

resource "aws_amplify_app" "deskops" {
  name         = "deskops"
  repository   = var.repo_url
  access_token = var.github_token

  build_spec = <<-EOT
    version: 1
    applications:
      - appRoot: application/frontend
        frontend:
          phases:
            preBuild:
              commands: [npm ci]
            build:
              commands: [npm run build]
          artifacts:
            baseDirectory: dist
            files: ['**/*']
  EOT

  environment_variables = {
    VITE_API_URL              = "https://${var.nlb_hostname}/api"
    AMPLIFY_MONOREPO_APP_ROOT = "application/frontend"
  }

  custom_rule {
    source = "</^[^.]+$|\\.(?!(css|gif|ico|jpg|js|png|txt|svg|woff|ttf|map|json)$)([^.]+$)/>"
    status = "200"
    target = "/index.html"
  }
}

resource "aws_amplify_branch" "main" {
  app_id            = aws_amplify_app.deskops.id
  branch_name       = "main"
  enable_auto_build = true
}

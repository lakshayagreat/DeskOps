resource "aws_ecr_repository" "repo" {
  for_each = toset(var.repositories)
  name     = "deskops-${var.environment}-${each.key}"

  image_tag_mutability = "MUTABLE"
  
  image_scanning_configuration {
    scan_on_push = true
  }

  tags = {
    Environment = var.environment
  }
}

# Lifecycle policy to keep only the last 10 images to save storage costs
resource "aws_ecr_lifecycle_policy" "policy" {
  for_each   = aws_ecr_repository.repo
  repository = each.value.name

  policy = jsonencode({
    rules = [{
      rulePriority = 1
      description  = "Keep last 10 images"
      selection = {
        tagStatus   = "any"
        countType   = "imageCountMoreThan"
        countNumber = 10
      }
      action = {
        type = "expire"
      }
    }]
  })
}

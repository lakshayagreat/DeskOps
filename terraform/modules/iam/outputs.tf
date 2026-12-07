output "eks_cluster_role_arn" {
  value = aws_iam_role.eks_cluster.arn
}
output "eks_node_group_role_arn" {
  value = aws_iam_role.eks_node_group.arn
}

output "fluent_bit_irsa_role_arn" {
  value = aws_iam_role.fluent_bit_irsa.arn
}

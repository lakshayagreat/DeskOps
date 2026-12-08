resource "aws_cloudwatch_event_rule" "dangerous_api_calls" {
  name        = "deskops-${var.environment}-dangerous-api"
  description = "Alert on destructive AWS API calls"
  event_pattern = jsonencode({
    source      = ["aws.ec2", "aws.eks", "aws.rds", "aws.s3"]
    detail-type = ["AWS API Call via CloudTrail"]
    detail = {
      eventName = [
        "DeleteCluster", "DeleteNodegroup", "DeleteDBInstance",
        "TerminateInstances", "DeleteBucket", "DeleteVolume"
      ]
    }
  })
}

resource "aws_cloudwatch_event_target" "sns" {
  rule      = aws_cloudwatch_event_rule.dangerous_api_calls.name
  target_id = "SendToSNS"
  arn       = var.sns_topic_arn
}

data "aws_iam_policy_document" "sns_topic_policy" {
  statement {
    effect    = "Allow"
    actions   = ["SNS:Publish"]
    resources = [var.sns_topic_arn]
    principals {
      type        = "Service"
      identifiers = ["events.amazonaws.com"]
    }
  }
}

resource "aws_sns_topic_policy" "alerts" {
  arn    = var.sns_topic_arn
  policy = data.aws_iam_policy_document.sns_topic_policy.json
}

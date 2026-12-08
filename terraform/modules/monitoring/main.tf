# SNS topic for alerts
resource "aws_sns_topic" "alerts" {
  name = "deskops-${var.environment}-alerts"
}

resource "aws_sns_topic_subscription" "email" {
  topic_arn = aws_sns_topic.alerts.arn
  protocol  = "email"
  endpoint  = var.alert_email
}

# Metric filter: backend 5xx errors (matches 5xx inside the JSON "log" field)
resource "aws_cloudwatch_log_metric_filter" "backend_5xx" {
  name           = "deskops-${var.environment}-backend-5xx"
  log_group_name = "/deskops/${var.environment}/apps"
  depends_on     = [var.log_group_dependency]
  # Matches any 5xx status code inside the text log field
  pattern        = "{ $.log = %5[0-9][0-9]% }"

  metric_transformation {
    name          = "Backend5xxCount"
    namespace     = "DeskOps/${var.environment}"
    value         = "1"
    default_value = "0"
  }
}

# Alarm: 5xx > 5 in 5 min
resource "aws_cloudwatch_metric_alarm" "backend_5xx" {
  alarm_name          = "deskops-${var.environment}-backend-5xx-high"
  comparison_operator = "GreaterThanThreshold"
  evaluation_periods  = 1
  metric_name         = aws_cloudwatch_log_metric_filter.backend_5xx.metric_transformation[0].name
  namespace           = aws_cloudwatch_log_metric_filter.backend_5xx.metric_transformation[0].namespace
  period              = 300
  statistic           = "Sum"
  threshold           = 5
  alarm_description   = "Backend 5xx errors exceeded 5 in 5 minutes"
  alarm_actions       = [aws_sns_topic.alerts.arn]
  treat_missing_data  = "notBreaching"
}

# Metric filter: pod restarts (CrashLoopBackOff / BackOff)
resource "aws_cloudwatch_log_metric_filter" "pod_restart" {
  name           = "deskops-${var.environment}-pod-restarts"
  log_group_name = "/deskops/${var.environment}/apps"
  depends_on     = [var.log_group_dependency]
  pattern        = "?Back-off ?CrashLoopBackOff ?OOMKilled"

  metric_transformation {
    name          = "PodRestartEvents"
    namespace     = "DeskOps/${var.environment}"
    value         = "1"
    default_value = "0"
  }
}

resource "aws_cloudwatch_metric_alarm" "pod_restart" {
  alarm_name          = "deskops-${var.environment}-pod-restart-high"
  comparison_operator = "GreaterThanThreshold"
  evaluation_periods  = 1
  metric_name         = aws_cloudwatch_log_metric_filter.pod_restart.metric_transformation[0].name
  namespace           = aws_cloudwatch_log_metric_filter.pod_restart.metric_transformation[0].namespace
  period              = 300
  statistic           = "Sum"
  threshold           = 3
  alarm_description   = "Pod restarts exceeded 3 in 5 minutes"
  alarm_actions       = [aws_sns_topic.alerts.arn]
  treat_missing_data  = "notBreaching"
}

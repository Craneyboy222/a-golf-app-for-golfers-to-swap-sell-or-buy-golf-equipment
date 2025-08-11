variable "aws_account_id" {}
variable "region" {
  default = "us-east-1"
}
variable "cluster_name" {
  default = "enterprise-cluster"
}
variable "vpc_id" {}
variable "subnets" {
  type = list(string)
}
variable "node_instance_type" {
  default = "t3.medium"
}
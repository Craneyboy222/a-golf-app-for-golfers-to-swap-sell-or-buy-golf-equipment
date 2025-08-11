provider "aws" {
  region = "us-east-1"
}

resource "aws_s3_bucket" "app_images" {
  bucket = "enterprise-app-images"
  acl    = "private"
}

resource "aws_iam_role" "eks_role" {
  name = "eks-cluster-role"
  assume_role_policy = jsonencode({
    Statement = [{
      Action = "sts:AssumeRole"
      Effect = "Allow"
      Principal = {
        Service = "eks.amazonaws.com"
      }
    }]
    Version = "2012-10-17"
  })
}

module "eks" {
  source          = "terraform-aws-modules/eks/aws"
  cluster_name    = "enterprise-cluster"
  cluster_version = "1.21"
  subnets         = aws_subnet.private.*.id
  vpc_id          = aws_vpc.main.id
  node_groups = {
    eks_nodes = {
      desired_capacity = 2
      max_capacity     = 3
      min_capacity     = 1
      instance_type    = "t3.medium"
    }
  }
}
# 1. VPC
resource "aws_vpc" "main" {
  cidr_block           = var.vpc_cidr
  enable_dns_hostnames = true
  enable_dns_support   = true

  tags = {
    Name = "deskops-${var.environment}-vpc"
    Environment = var.environment
  }
}

# 2. Internet Gateway
resource "aws_internet_gateway" "igw" {
  vpc_id = aws_vpc.main.id

  tags = {
    Name = "deskops-${var.environment}-igw"
    Environment = var.environment
  }
}

# 3. Public Subnets
resource "aws_subnet" "public" {
  count                   = length(var.public_subnets)
  vpc_id                  = aws_vpc.main.id
  cidr_block              = var.public_subnets[count.index]
  availability_zone       = data.aws_availability_zones.available.names[count.index]
  map_public_ip_on_launch = true

  tags = {
    Name = "deskops-${var.environment}-public-${count.index + 1}"
    Environment = var.environment
    "kubernetes.io/role/elb" = "1" # Tells AWS LB controller to use this subnet
  }
}

# 4. Private Subnets
resource "aws_subnet" "private" {
  count             = length(var.private_subnets)
  vpc_id            = aws_vpc.main.id
  cidr_block        = var.private_subnets[count.index]
  availability_zone = data.aws_availability_zones.available.names[count.index]

  tags = {
    Name = "deskops-${var.environment}-private-${count.index + 1}"
    Environment = var.environment
  }
}

# 5. NAT Gateway (Conditional based on create_nat)
resource "aws_eip" "nat" {
  count  = var.create_nat ? 1 : 0
  domain = "vpc"

  tags = {
    Name = "deskops-${var.environment}-nat-eip"
  }
}

resource "aws_nat_gateway" "nat" {
  count         = var.create_nat ? 1 : 0
  allocation_id = aws_eip.nat[0].id
  subnet_id     = aws_subnet.public[0].id

  tags = {
    Name = "deskops-${var.environment}-nat"
    Environment = var.environment
  }
  depends_on = [aws_internet_gateway.igw]
}

# 6. Data source for AZs
data "aws_availability_zones" "available" {
  state = "available"
}

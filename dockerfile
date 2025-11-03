# 使用官方 Node 镜像作为构建环境
FROM node:18-alpine AS builder

# 设置工作目录
WORKDIR /app

# 复制 package.json 和 package-lock.json
COPY package*.json ./

# 安装依赖
RUN npm ci

# 复制所有文件到容器
COPY . .

# 设置生产环境变量
ENV NODE_ENV production

# 构建应用
RUN npm run build

# 暴露端口（NestJS 默认 3000 端口）
EXPOSE 3000

# 启动应用
CMD ["node", "dist/main"]
FROM node:18

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

# tạo thư mục logs trong container
RUN mkdir -p /app/logs

EXPOSE 4000

CMD ["npm", "run", "dev"]

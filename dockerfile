# Nginx base image
FROM nginx:alpine

# Old html fayllarni o‘chiramiz
RUN rm -rf /usr/share/nginx/html/*

# Loyihadagi barcha fayllarni container ichiga ko‘chiramiz
COPY . /usr/share/nginx/html

# Port ochamiz
EXPOSE 80

# Nginx ishga tushadi
CMD ["nginx", "-g", "daemon off;"]
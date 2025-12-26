# Gunakan image Nginx terbaru sebagai base image
FROM nginx:alpine
# Hapus file default yang ada di direktori HTML Nginx
RUN rm -rf /usr/share/nginx/html/*
# Salin semua file dari folder saat ini ke direktori root Nginx
COPY . /usr/share/nginx/html
# Ekspos port 80, ini adalah port default Nginx
EXPOSE 80
# Perintah default Nginx untuk dijalankan saat container dimulai
CMD ["nginx", "-g", "daemon off;"]
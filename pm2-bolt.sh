#!/bin/bash

# Comprobar si PM2 está instalado
if ! command -v pm2 &> /dev/null; then
    echo "PM2 no está instalado. Instalando..."
    npm install -g pm2
fi

# Comprobar el comando
case "$1" in
    start)
        echo "Iniciando la aplicación Bolt con PM2..."
        # Primero construye la aplicación si no se ha hecho
        npm run build
        # Preparar el script para wrangler con los bindings
        ./prepare-pm2.sh
        # Inicia la aplicación con PM2 usando el archivo de configuración
        pm2 start pm2.config.cjs
        ;;
    stop)
        echo "Deteniendo la aplicación Bolt..."
        pm2 stop bolt
        ;;
    restart)
        echo "Reiniciando la aplicación Bolt..."
        pm2 restart bolt
        ;;
    status)
        echo "Estado de la aplicación Bolt:"
        pm2 status bolt
        ;;
    logs)
        echo "Mostrando logs de la aplicación Bolt:"
        pm2 logs bolt
        ;;
    delete)
        echo "Eliminando la aplicación Bolt de PM2..."
        pm2 delete bolt
        ;;
    *)
        echo "Uso: $0 {start|stop|restart|status|logs|delete}"
        exit 1
        ;;
esac

exit 0

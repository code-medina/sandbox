# Mi CLI Básica con Node.js & Meow 🚀

Una interfaz de línea de comandos (CLI) simple y moderna construida con **Node.js**, **pnpm** y **Meow** para procesar argumentos y banderas en la terminal.

---

## 🛠️ Requisitos Previos

Antes de empezar, asegúrate de tener instalado:
* **Node.js** (Versión 18 o superior recomendada)
* **pnpm** (Versión 11 o superior)

---

## 📦 Instalación y Configuración Local

Sigue estos pasos para configurar el proyecto en tu entorno de desarrollo:

### 1. Clonar el repositorio e instalar dependencias
Si estás descargando el proyecto por primera vez, instala los módulos necesarios ejecutando:
```bash
pnpm install
```

### 2. Dar permisos de ejecución (Solo Linux/macOS)
Para que tu sistema operativo permita usar el archivo principal como un comando ejecutable, otórgale permisos:
```bash
chmod +x index.js
```

### 3. Configurar las variables de entorno de pnpm (Solo la primera vez)
Si es la primera vez que instalas herramientas globales con `pnpm`, debes preparar tu terminal:
```bash
pnpm setup
```
Luego, recarga la configuración de tu consola para aplicar los cambios de inmediato:
```bash
source ~/.bashrc
```
*(Nota: Si usas Zsh en lugar de Bash, ejecuta `source ~/.zshrc`)*.

### 4. Instalar la CLI de forma global en tu máquina
Vincula este proyecto local con los comandos globales de tu sistema corriendo el siguiente comando desde la raíz de la carpeta:
```bash
pnpm add -g .
```

---

## 🚀 Modos de Uso y Pruebas

Una vez instalada, puedes invocar tu herramienta desde **cualquier carpeta de tu terminal** usando el comando registrado (`mi-comando`):

### 1. Saludo básico por defecto
```bash
mi-comando
# Salida: Hola, Mundo!
```

### 2. Pasar un argumento (Nombre)
```bash
mi-comando Damian
# Salida: Hola Damian!
```

### 3. Usar la bandera de gritar (`--gritar` o `-g`)
```bash
mi-comando Damian --gritar
# Salida: HOLA DAMIAN!!!
```

### 4. Ver el menú de ayuda automático
La librería `meow` genera automáticamente la documentación de soporte al usar las banderas estándar:
```bash
mi-comando --help
# o también:
mi-comando -h
```

---

## 🔄 ¿Cómo aplicar cambios si editas el código?

Si realizas modificaciones dentro de tu archivo `index.js`, **no necesitas reiniciar nada**. Al estar enlazado globalmente hacia tu archivo local, los cambios que guardes se verán reflejados inmediatamente la próxima vez que ejecutes `mi-comando` en la terminal.

## 🔄 ¿Cómo desintarlo globalmete?

Para desinstalarlo con pnpm rm -g, debes usar el valor de la propiedad "name" de tu package.json.
si name es: 2026-clinode-basic

``` bash
pnpm rm -g 2026-clinode-basic
```

Cuando ejecutaste pnpm rm -g, pnpm borró el comando saludar de la carpeta de ejecutables globales (/home/tu_usuario/.local/share/pnpm/bin), pero dejó la carpeta intacta en tu $PATH.
Esto pasa por dos razones muy lógicas:
1. La ruta es para todo pnpm: Esa misma carpeta sirve para cualquier otra CLI o herramienta global que instales en el futuro con pnpm (por ejemplo, si instalas vite, eslint o cualquier otro paquete global). Si pnpm la borrara del PATH, rompería todas tus demás herramientas.
2. pnpm setup escribe en texto plano: Ese comando agregó líneas de código permanentes dentro de tu archivo ~/.bashrc. El sistema operativo no modifica ni borra líneas de ese archivo automáticamente al desinstalar un paquete por seguridad.

💡 En resumen

Tu sistema quedó perfectamente limpio. El comando saludar ya no existe en tu computadora, y la ruta que quedó en tu PATH simplemente se queda "esperando" por si en el futuro decides crear otra CLI o instalar una herramienta global. No consume recursos ni ralentiza tu terminal.
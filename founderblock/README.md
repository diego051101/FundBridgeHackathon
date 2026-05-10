**FundBridge - Configuración Local y Despliegue**
Este repositorio contiene el frontend de FundBridge, una plataforma Web3 para conectar startups con inversionistas, construida con Next.js y desplegada en la red de Solana.

## 🚀 Instalación y Ejecución Local
Sigue estos pasos para configurar el entorno de desarrollo en tu máquina.

1. **Requisitos Previos**
Asegúrate de tener instalado:

- Node.js (Versión 18.x o superior)

- npm o pnpm

- Phantom Wallet instalada en tu navegador (configurada en Solana Devnet).

2. **Clonar y Preparar el Proyecto**
Ejecuta los siguientes comandos en tu terminal:

git clone <https://github.com/diego051101/FundBridge>
cd founderblock
npm install

3. **Comandos de Ejecución**
Todos los comandos deben ejecutarse desde la carpeta raíz (/founderblock):

- Modo Desarrollo: npm run dev

- Levanta el servidor en http://localhost:3000.

- Construcción para Producción: npm run build

- Genera la versión optimizada para subir a Vercel.

- Previsualizar Producción: npm run start

## 📂 Estructura de Carpetas Clave

/src/app: Contiene las páginas principales y la lógica de rutas de Next.js.

/src/components/forms: Aquí se encuentra la lógica Web3. Los archivos startup-form.tsx e investor-form.tsx contienen las llamadas al Smart Contract de Solana.

/src/lib: Almacena el store.ts (Zustand) para el manejo de estados globales.

/public: Recursos estáticos como logos e imágenes.

## ⚠️ Precauciones y Notas Importantes
Configuración de la Wallet:

- Red de Solana: Para que el proyecto funcione localmente, abre tu Phantom Wallet, ve a Configuración > Ajustes de Desarrollador y activa el Modo de Prueba (Test Mode). Asegúrate de estar en Solana Devnet.

- Fondos (SOL): Necesitas un poco de SOL de prueba para firmar los registros. Puedes obtenerlo en el Solana Faucet.

Smart Contract (Memo Program)
- El proyecto utiliza el programa oficial de Solana: MemoSq4gqABAXKb96qnH8TysNcWxMyWCqXgDLGmfcHr.

- No modifiques esta dirección a menos que despliegues tu propio programa personalizado en Rust, de lo contrario las firmas de los formularios fallarán.

Despliegue en Vercel

- Sube tus cambios a GitHub.

- Conecta tu cuenta de Vercel con el repositorio.

- Importante: Si el build falla por errores de tipos (TypeScript), asegúrate de que el archivo next.config.mjs tenga activada la opción ignoreBuildErrors: true.

## 🛠️ Tecnologías Utilizadas

- Next.js 14 (App Router)

- Tailwind CSS + Shadcn UI

- Solana Web3.js & @solana/wallet-adapter

- Zustand (Estado global)

## 👥 El Equipo

Proyecto desarrollado por un equipo multidisciplinario de ingenieros:

- **Diego Salinas**: Civil Computer Engineer - Fullstack Developer & Web3 Integration.
- **Thomas Jackson**: Civil Computer Engineer - Fullstack Developer & Systems Architecture.
- **Diego Navarrete**: Industrial Civil Engineer - Business Strategy & Product Operations.
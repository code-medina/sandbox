import 'dotenv/config';import 'dotenv/config';
import app from './app.js';
import { conectionDB } from './db/database.js';
import './models/index.js'; // Registra todos los modelos y sus asociaciones

const PORT = process.env.PORT || 8888;

async function bootstrap() {
  try {
    await conectionDB.authenticate();
    console.log('✅ Conexión a PostgreSQL (Neon) establecida correctamente.');

    app.listen(PORT, () => {
      console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('❌ No se pudo conectar a la base de datos:', error);
    process.exit(1);
  }
}

bootstrap();

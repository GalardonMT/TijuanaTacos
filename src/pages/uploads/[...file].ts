import fs from 'fs';
import path from 'path';

export const GET = async ({ params }) => {
  const { file } = params;
  if (!file) {
    return new Response('Not found', { status: 404 });
  }

  // Rutas seguras para evitar path traversal
  const safeFile = path.normalize(file).replace(/^(\.\.(\/|\\|$))+/, '');
  const filePath = path.join(process.cwd(), 'public', 'uploads', safeFile);
  
  if (!fs.existsSync(filePath)) {
    return new Response('Not found', { status: 404 });
  }

  try {
    const buffer = fs.readFileSync(filePath);
    
    // Determinar mime type
    const ext = path.extname(safeFile).toLowerCase();
    let mimeType = 'application/octet-stream';
    if (ext === '.jpg' || ext === '.jpeg') mimeType = 'image/jpeg';
    else if (ext === '.png') mimeType = 'image/png';
    else if (ext === '.webp') mimeType = 'image/webp';
    else if (ext === '.gif') mimeType = 'image/gif';
    else if (ext === '.svg') mimeType = 'image/svg+xml';

    return new Response(buffer, {
      headers: {
        'Content-Type': mimeType,
        'Cache-Control': 'public, max-age=31536000'
      }
    });
  } catch (error) {
    console.error("Error reading file:", error);
    return new Response('Error loading image', { status: 500 });
  }
}
